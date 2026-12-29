import { NextRequest, NextResponse } from "next/server";
import { getSiteContent, saveSiteContent } from "@/lib/db";
import { defaultSiteContent } from "@/lib/defaultData";
import { SiteContent } from "@/lib/types";
import { isAdminRequest, rateLimit, getClientIp } from "@/lib/auth";

export const dynamic = "force-dynamic";

/**
 * Admin-only content API.
 * - GET  : requires an authenticated admin session.
 * - PUT  : requires an authenticated admin session + Zod-style validation.
 * Both are rate-limited per client IP.
 */

export async function GET(req: NextRequest) {
  if (!(await isAdminRequest(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }
  if (!rateLimit(`content:${getClientIp(req)}`, 60, 60 * 1000)) {
    return NextResponse.json({ ok: false, error: "Rate limit exceeded." }, { status: 429 });
  }
  try {
    const result = await getSiteContent();
    return NextResponse.json({ ok: true, source: result.source, content: result.content });
  } catch (err) {
    return NextResponse.json({ ok: false, error: "Failed to load content." }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  if (!(await isAdminRequest(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }
  if (!rateLimit(`content-put:${getClientIp(req)}`, 30, 60 * 1000)) {
    return NextResponse.json({ ok: false, error: "Rate limit exceeded." }, { status: 429 });
  }

  // Request size guard.
  const len = req.headers.get("content-length");
  if (len && Number(len) > 2 * 1024 * 1024) {
    return NextResponse.json({ ok: false, error: "Payload too large." }, { status: 413 });
  }

  try {
    const body = (await req.json()) as { content?: SiteContent; reset?: boolean };

    let nextContent: SiteContent;
    if (body.reset) {
      nextContent = defaultSiteContent;
    } else {
      // Validate the shape of the provided content before persisting.
      if (!body.content || typeof body.content !== "object") {
        return NextResponse.json({ ok: false, error: "Missing content payload." }, { status: 400 });
      }
      const c = body.content;
      const errors: string[] = [];
      if (!c.brand || typeof c.brand !== "object") errors.push("Invalid brand.");
      if (!Array.isArray(c.services)) errors.push("services must be an array.");
      if (!Array.isArray(c.projects)) errors.push("projects must be an array.");
      if (!Array.isArray(c.industries)) errors.push("industries must be an array.");
      if (!Array.isArray(c.careers)) errors.push("careers must be an array.");
      if (!Array.isArray(c.blog)) errors.push("blog must be an array.");
      if (!Array.isArray(c.testimonials)) errors.push("testimonials must be an array.");
      if (!Array.isArray(c.faqs)) errors.push("faqs must be an array.");
      if (!Array.isArray(c.stats)) errors.push("stats must be an array.");
      if (!c.hero || typeof c.hero !== "object") errors.push("Invalid hero.");
      if (!c.about || typeof c.about !== "object") errors.push("Invalid about.");
      if (errors.length) {
        return NextResponse.json(
          { ok: false, error: "Invalid content: " + errors.join(" ") },
          { status: 400 }
        );
      }
      nextContent = c as SiteContent;
    }

    const result = await saveSiteContent(nextContent);
    return NextResponse.json({ ok: true, source: result.source, content: result.content });
  } catch (err) {
    return NextResponse.json({ ok: false, error: "Failed to save content." }, { status: 500 });
  }
}
