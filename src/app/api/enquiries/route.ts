import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createEnquiry, getEnquiries, updateEnquiryStatus } from "@/lib/db";
import { isAdminRequest, rateLimit, getClientIp } from "@/lib/auth";

export const dynamic = "force-dynamic";

const EnquirySchema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email().max(160),
  company: z.string().max(120).optional().default(""),
  phone: z.string().max(40).optional().default(""),
  service: z.string().min(1).max(120),
  message: z.string().max(2000).optional().default(""),
});

const StatusSchema = z.object({
  id: z.string().min(1).max(120),
  status: z.enum(["new", "reviewed", "contacted"]),
});

/**
 * Enquiries API.
 * - POST   : public — anyone can submit a contact enquiry (rate-limited).
 * - GET    : admin-only — lists enquiry records.
 * - PATCH  : admin-only — updates an enquiry status (validates the ID).
 */

export async function GET(req: NextRequest) {
  if (!(await isAdminRequest(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }
  if (!rateLimit(`enquiries:${getClientIp(req)}`, 60, 60 * 1000)) {
    return NextResponse.json({ ok: false, error: "Rate limit exceeded." }, { status: 429 });
  }
  try {
    const enquiries = await getEnquiries();
    return NextResponse.json({ ok: true, enquiries });
  } catch (err) {
    return NextResponse.json({ ok: false, error: "Failed to load enquiries." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (!rateLimit(`enquiry-submit:${ip}`, 10, 60 * 1000)) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Please try again later." },
      { status: 429 }
    );
  }

  const len = req.headers.get("content-length");
  if (len && Number(len) > 64 * 1024) {
    return NextResponse.json({ ok: false, error: "Message too large." }, { status: 413 });
  }

  try {
    const json = await req.json();
    const parsed = EnquirySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid name, email and service." },
        { status: 400 }
      );
    }
    const created = await createEnquiry(parsed.data);
    return NextResponse.json({ ok: true, enquiry: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ ok: false, error: "Failed to submit enquiry." }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  if (!(await isAdminRequest(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }
  if (!rateLimit(`enquiry-patch:${getClientIp(req)}`, 60, 60 * 1000)) {
    return NextResponse.json({ ok: false, error: "Rate limit exceeded." }, { status: 429 });
  }

  try {
    const json = await req.json();
    const parsed = StatusSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid id or status." },
        { status: 400 }
      );
    }
    const ok = await updateEnquiryStatus(parsed.data.id, parsed.data.status);
    if (!ok) {
      return NextResponse.json({ ok: false, error: "Enquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ ok: false, error: "Failed to update enquiry." }, { status: 500 });
  }
}
