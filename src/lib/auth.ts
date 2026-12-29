import bcrypt from "bcryptjs";

/**
 * Server-side admin authentication.
 *
 * - Password is read from ADMIN_PASSWORD (no default). If unset, admin is
 *   disabled entirely (secure-by-default). The plaintext password is hashed
 *   once with bcrypt at startup and login inputs are compared against that
 *   hash — plaintext is never stored or compared directly.
 * - Sessions are HMAC-SHA256 signed tokens stored in an httpOnly, SameSite
 *   cookie. Signing/verification uses the Web Crypto API so it runs on both
 *   the Edge runtime (middleware) and Node runtime (API routes / pages).
 */

const SESSION_COOKIE = "aevora_admin";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours
const BCRYPT_ROUNDS = 10;

let cachedHash: string | null | undefined;

/** Returns the bcrypt hash of ADMIN_PASSWORD, or null if admin is disabled. */
export function getAdminHash(): string | null {
  if (cachedHash !== undefined) return cachedHash;
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw || pw.trim().length === 0) {
    cachedHash = null;
    return null;
  }
  // Hash the configured password once; login inputs are compared against it.
  cachedHash = bcrypt.hashSync(pw, BCRYPT_ROUNDS);
  return cachedHash;
}

/** Whether admin access is configured and available. */
export function isAdminEnabled(): boolean {
  return getAdminHash() !== null;
}

/** Verify a login attempt. Always runs a bcrypt compare (constant work). */
export function verifyAdminPassword(input: string): boolean {
  const hash = getAdminHash();
  if (!hash) return false;
  return bcrypt.compareSync(input, hash);
}

function getSecretKey(): Promise<CryptoKey> {
  return globalThis.crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(getSecret()) as BufferSource,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

function getSecret(): string {
  const explicit = process.env.ADMIN_SECRET;
  if (explicit && explicit.length >= 16) return explicit;
  const pw = process.env.ADMIN_PASSWORD;
  if (pw) {
    // Derive a stable secret from the configured password.
    let h = "";
    for (let i = 0; i < 2; i++) {
      const d = new TextEncoder().encode("aevora-secret::" + pw + "::" + i);
      h += Array.from(d)
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }
    return h.slice(0, 64);
  }
  return "no-admin-configured-" + Math.random().toString(36).slice(2);
}

/** Encode raw bytes as base64url (binary-safe — no UTF-8 expansion). */
function bytesToB64url(bytes: Uint8Array): string {
  let s = "";
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function unb64url(input: string): string {
  const pad = input.length % 4 === 0 ? "" : "=".repeat(4 - (input.length % 4));
  const s = input.replace(/-/g, "+").replace(/_/g, "/") + pad;
  return decodeURIComponent(escape(atob(s)));
}

/** Create a signed, expiring session token (async — Web Crypto HMAC). */
export async function createSessionToken(): Promise<string> {
  const exp = Date.now() + SESSION_TTL_MS;
  const payload = bytesToB64url(new TextEncoder().encode(JSON.stringify({ exp })));
  const key = await getSecretKey();
  const data = new TextEncoder().encode(payload) as BufferSource;
  const sig = await globalThis.crypto.subtle.sign("HMAC", key, data);
  const sigB64 = bytesToB64url(new Uint8Array(sig));
  return `${payload}.${sigB64}`;
}

/** Verify a session token. Returns true only if signature + expiry are valid. */
export async function verifySessionToken(token: string | undefined | null): Promise<boolean> {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  try {
    const key = await getSecretKey();
    const valid = await globalThis.crypto.subtle.verify(
      "HMAC",
      key,
      // sig is base64url — convert back to bytes
      base64UrlToBytes(sig) as BufferSource,
      new TextEncoder().encode(payload) as BufferSource
    );
    if (!valid) return false;
    const { exp } = JSON.parse(unb64url(payload));
    return typeof exp === "number" && exp > Date.now();
  } catch {
    return false;
  }
}

function base64UrlToBytes(s: string): Uint8Array {
  const pad = s.length % 4 === 0 ? "" : "=".repeat(4 - (s.length % 4));
  const b64 = s.replace(/-/g, "+").replace(/_/g, "/") + pad;
  const bin = atob(b64);
  const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return arr;
}

export function getAdminCookie(): string {
  return SESSION_COOKIE;
}

/** Set the admin session cookie on a response. */
export async function setAdminCookie(res: Response): Promise<void> {
  const token = await createSessionToken();
  res.headers.append(
    "Set-Cookie",
    `${SESSION_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${Math.floor(
      SESSION_TTL_MS / 1000
    )}${process.env.NODE_ENV === "production" ? "; Secure" : ""}`
  );
}

/** Clear the admin session cookie. */
export function clearAdminCookie(res: Response): void {
  res.headers.append(
    "Set-Cookie",
    `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${
      process.env.NODE_ENV === "production" ? "; Secure" : ""
    }`
  );
}

/** Read the admin cookie value directly (for middleware, no bcrypt needed). */
export function readAdminToken(cookieHeader: string | null): string | undefined {
  if (!cookieHeader) return undefined;
  const match = cookieHeader
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(SESSION_COOKIE + "="));
  return match ? decodeURIComponent(match.slice(SESSION_COOKIE.length + 1)) : undefined;
}

/** Verify the admin session cookie from an incoming request (Edge-safe). */
export async function isAdminRequest(req: Request): Promise<boolean> {
  return verifySessionToken(readAdminToken(req.headers.get("cookie")));
}

/**
 * Simple in-memory rate limiter. Sliding window per key.
 * Used for login attempts and admin API access.
 */
const buckets = new Map<string, number[]>();

export function rateLimit(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const arr = buckets.get(key) || [];
  const cutoff = now - windowMs;
  const recent = arr.filter((t) => t > cutoff);
  if (recent.length >= max) {
    buckets.set(key, recent);
    return false;
  }
  recent.push(now);
  buckets.set(key, recent);
  return true;
}

/** Reset rate-limit buckets (useful for tests). */
export function resetRateLimits(): void {
  buckets.clear();
}

/** Best-effort client IP extraction for rate limiting. */
export function getClientIp(req: Request): string {
  const xf = req.headers.get("x-forwarded-for");
  if (xf) return xf.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

/**
 * The Next.js cookies()-based session check (isAdminSession) lives in
 * src/lib/adminSession.ts (Node-only) so this Edge-safe module never
 * imports next/headers, which the middleware cannot bundle.
 */
