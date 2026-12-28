import { NextRequest, NextResponse } from "next/server";
import { getSiteContent, saveSiteContent } from "@/lib/db";
import { defaultSiteContent } from "@/lib/defaultData";
import { SiteContent } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const result = await getSiteContent();
    return NextResponse.json({ ok: true, source: result.source, content: result.content });
  } catch (err) {
    return NextResponse.json({ ok: false, error: (err as Error).message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = (await req.json()) as { content?: SiteContent; reset?: boolean };
    const nextContent = body.reset ? defaultSiteContent : body.content;
    if (!nextContent) {
      return NextResponse.json({ ok: false, error: "Missing content payload" }, { status: 400 });
    }
    const result = await saveSiteContent(nextContent);
    return NextResponse.json({ ok: true, source: result.source, content: result.content });
  } catch (err) {
    return NextResponse.json({ ok: false, error: (err as Error).message }, { status: 500 });
  }
}
