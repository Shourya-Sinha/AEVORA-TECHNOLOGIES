import { NextRequest, NextResponse } from "next/server";
import { readAdminToken, verifySessionToken, getAdminCookie } from "@/lib/auth";

/**
 * Middleware:
 * 1. Protects the admin area (/admin/*) — redirects unauthenticated users to
 *    the login page. The login page itself and the auth API are exempt.
 * 2. Applies security headers to every response.
 */

const PUBLIC_ADMIN_PATHS = ["/admin/login"];

function isPublicAdminPath(pathname: string): boolean {
  return PUBLIC_ADMIN_PATHS.some((p) => pathname === p || pathname.startsWith(p + "/"));
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const res = NextResponse.next();

  // --- Security headers on every response ---
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("X-Frame-Options", "DENY");
  res.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  res.headers.set("Permissions-Policy", "geolocation=(), microphone=(), camera=()");
  res.headers.set("X-XSS-Protection", "1; mode=block");
  res.headers.set("Cross-Origin-Opener-Policy", "same-origin");
  res.headers.set("Cross-Origin-Resource-Policy", "same-origin");
  // Content-Security-Policy: allow Next.js inline scripts/styles + self.
  res.headers.set(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; ")
  );

  // --- Protect the admin area ---
  if (pathname.startsWith("/admin")) {
    if (isPublicAdminPath(pathname)) {
      // Already logged in? Skip the login page.
      const token = readAdminToken(req.headers.get("cookie"));
      if (token && (await verifySessionToken(token))) {
        const url = req.nextUrl.clone();
        url.pathname = "/admin";
        url.search = "";
        return NextResponse.redirect(url);
      }
      return res;
    }
    const token = readAdminToken(req.headers.get("cookie"));
    if (!token || !(await verifySessionToken(token))) {
      const url = req.nextUrl.clone();
      url.pathname = "/admin/login";
      url.search = `?next=${encodeURIComponent(pathname)}`;
      return NextResponse.redirect(url);
    }
  }

  return res;
}

export const config = {
  // Apply security headers to every route (and admin protection for /admin).
  // Exclude Next.js static assets & sitemap/robots to avoid overhead.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)"],
};
