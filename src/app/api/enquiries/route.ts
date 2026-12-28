import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createEnquiry, getEnquiries, updateEnquiryStatus } from "@/lib/db";

export const dynamic = "force-dynamic";

const EnquirySchema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email(),
  company: z.string().max(120).optional().default(""),
  phone: z.string().max(40).optional().default(""),
  service: z.string().min(1).max(120),
  message: z.string().max(2000).optional().default(""),
});

export async function GET() {
  try {
    const enquiries = await getEnquiries();
    return NextResponse.json({ ok: true, enquiries });
  } catch (err) {
    return NextResponse.json({ ok: false, error: (err as Error).message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const json = await req.json();
    const parsed = EnquirySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: "Please provide a valid name, email and service." }, { status: 400 });
    }
    const created = await createEnquiry(parsed.data);
    return NextResponse.json({ ok: true, enquiry: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ ok: false, error: (err as Error).message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { id, status } = (await req.json()) as { id?: string; status?: "new" | "reviewed" | "contacted" };
    if (!id || !status) {
      return NextResponse.json({ ok: false, error: "Missing id or status" }, { status: 400 });
    }
    const ok = await updateEnquiryStatus(id, status);
    return NextResponse.json({ ok });
  } catch (err) {
    return NextResponse.json({ ok: false, error: (err as Error).message }, { status: 500 });
  }
}
