import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import WorkExplorer from "@/components/WorkExplorer";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function WorkPage() {
  const { content } = await getSiteContent();
  return (
    <div className="min-h-screen">
      <Navbar brandName={content.brand.name} tagline={content.brand.tagline} />
      <main>
        <PageHero
          crumb="Work"
          titleStart="Software built for"
          titleRed="real operations."
          subtitle="Selected web platforms, mobile apps, enterprise ERP/CRM systems, AI agents and cloud migrations delivered by AEVORA."
        />
        <section className="py-16">
          <div className="mx-auto max-w-[1260px] px-6">
            <WorkExplorer projects={content.projects} />
          </div>
        </section>
      </main>
      <Footer brand={content.brand} />
    </div>
  );
}
