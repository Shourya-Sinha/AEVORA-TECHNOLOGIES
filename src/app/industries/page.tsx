import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import GlassCard from "@/components/GlassCard";
import { getSiteContent } from "@/lib/db";

const IND_ILLUST = ["software", "mobile", "database", "ai", "cloud", "security", "design", "globe"] as const;

export const dynamic = "force-dynamic";

export default async function IndustriesPage() {
  const { content } = await getSiteContent();
  return (
    <div className="min-h-screen">
      <Navbar brandName={content.brand.name} tagline={content.brand.tagline} />
      <main>
        <PageHero
          crumb="Industries"
          titleStart="Digital solutions across"
          titleRed="8 core sectors."
          subtitle="From Ananta's roots in construction and infrastructure to healthcare, logistics, manufacturing, retail and fintech."
        />
        <section className="py-16">
          <div className="mx-auto grid max-w-[1260px] gap-5 px-6 sm:grid-cols-2 lg:grid-cols-4">
            {content.industries.map((ind, i) => (
              <GlassCard key={ind.id} illustration={IND_ILLUST[i % IND_ILLUST.length]} className="flex flex-col rounded-2xl p-6">
                <span className="font-mono-code mb-3 text-xs text-[#ED102C]">0{i + 1}</span>
                <h3 className="font-heading mb-2 text-lg font-bold text-white">{ind.title}</h3>
                <p className="mb-4 flex-1 text-xs leading-relaxed text-zinc-400">{ind.description}</p>
                <ul className="space-y-1.5 border-t border-white/10 pt-3">
                  {ind.solutions.map((sol, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs text-zinc-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ED102C]" />
                      {sol}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link href="/contact" className="btn-crimson inline-flex rounded-full px-8 py-3.5 text-sm font-semibold">
              Discuss your industry needs →
            </Link>
          </div>
        </section>
      </main>
      <Footer brand={content.brand} />
    </div>
  );
}
