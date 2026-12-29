import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import DocumentControl, { DocMeta } from "@/components/DocumentControl";
import { getSiteContent } from "@/lib/db";
import { getDocMeta } from "@/lib/policyMeta";

export const dynamic = "force-dynamic";

/**
 * Shared shell for every public policy page. Generates a consistent
 * document header with current date/time, then renders the provided body.
 */
export default async function PolicyShell({
  crumb,
  titleStart,
  titleRed,
  titleEnd,
  subtitle,
  docId,
  title,
  children,
}: {
  crumb: string;
  titleStart: string;
  titleRed: string;
  titleEnd: string;
  subtitle: string;
  docId: string;
  title: string;
  children: React.ReactNode;
}) {
  const { content } = await getSiteContent();
  const meta: DocMeta = getDocMeta(docId, title);

  return (
    <div className="min-h-screen">
      <Navbar brandName={content.brand.name} tagline={content.brand.tagline} />
      <main>
        <PageHero
          crumb={crumb}
          titleStart={titleStart}
          titleRed={titleRed}
          titleEnd={titleEnd}
          subtitle={subtitle}
        />
        <section className="py-16">
          <div className="mx-auto max-w-4xl px-6">
            <DocumentControl meta={meta} />
            {children}
          </div>
        </section>
      </main>
      <Footer brand={content.brand} />
    </div>
  );
}
