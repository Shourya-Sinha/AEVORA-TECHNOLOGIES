import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ServicesExplorer from "@/components/ServicesExplorer";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  const { content } = await getSiteContent();
  return (
    <div className="min-h-screen">
      <Navbar brandName={content.brand.name} tagline={content.brand.tagline} />
      <main>
        <PageHero
          crumb="Services"
          titleStart={`${content.services.length}+`}
          titleRed="IT & Software Services"
          titleEnd="under one roof."
          subtitle="Filter by capability or search across our entire engineering, cloud, AI, cybersecurity, ERP, design and managed IT catalog."
        />
        <section className="py-16">
          <div className="mx-auto max-w-[1260px] px-6">
            <ServicesExplorer services={content.services} />
          </div>
        </section>
      </main>
      <Footer brand={content.brand} />
    </div>
  );
}
