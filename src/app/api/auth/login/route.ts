import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  verifyAdminPassword,
  setAdminCookie,
  rateLimit,
  getClientIp,
  isAdminEnabled,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

const LoginSchema = z.object({
  password: z.string().min(1).max(200),
});

export async function POST(req: NextRequest) {
  // Request size guard before parsing the body.
  const len = req.headers.get("content-length");
  if (len && Number(len) > 4096) {
    return NextResponse.json({ ok: false, error: "Request too large." }, { status: 413 });
  }

  const ip = getClientIp(req);
  // Rate limit login attempts: 10 per 15 minutes per IP.
  if (!rateLimit(`login:${ip}`, 10, 15 * 60 * 1000)) {
    return NextResponse.json(
      { ok: false, error: "Too many attempts. Please wait a few minutes." },
      { status: 429 }
    );
  }

  if (!isAdminEnabled()) {
    return NextResponse.json(
      { ok: false, error: "Admin access is not configured on this server." },
      { status: 503 }
    );
  }

  let parsed;
  try {
    const json = await req.json();
    parsed = LoginSchema.safeParse(json);
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid credentials." }, { status: 401 });
  }

  if (!verifyAdminPassword(parsed.data.password)) {
    return NextResponse.json({ ok: false, error: "Invalid credentials." }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  await setAdminCookie(res);
  return res;
}
