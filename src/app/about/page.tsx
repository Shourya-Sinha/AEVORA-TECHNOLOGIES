import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import GlassCard from "@/components/GlassCard";
import { getSiteContent } from "@/lib/db";

const HL_ILLUST = ["globe", "code", "ai", "design"] as const;

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const { content } = await getSiteContent();
  return (
    <div className="min-h-screen">
      <Navbar brandName={content.brand.name} tagline={content.brand.tagline} />
      <main>
        <PageHero
          crumb="About"
          titleStart="Built on"
          titleRed="accountability."
          titleEnd="Engineered for the future."
          subtitle={`${content.brand.name} ${content.brand.tagline} is the software, cloud and AI subdivision of ${content.brand.parentCompany} — extending nine years of physical infrastructure discipline into digital systems.`}
        />

        <section className="py-20">
          <div className="mx-auto grid max-w-[1260px] items-center gap-12 px-6 lg:grid-cols-2">
            <div>
              <p className="font-mono-code mb-3 text-xs uppercase tracking-[0.16em] text-[#ED102C]">
                {content.about.eyebrow}
              </p>
              <h2 className="font-heading text-3xl font-extrabold text-white">{content.about.heading}</h2>
              <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-base">{content.about.paragraph1}</p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">{content.about.paragraph2}</p>
              <a
                href={content.brand.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white hover:border-[#ED102C]"
              >
                Visit {content.brand.parentCompany} ↗
              </a>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {content.about.highlights.map((h, i) => (
                <GlassCard key={i} illustration={HL_ILLUST[i % HL_ILLUST.length]} className="rounded-2xl p-6">
                  <span className="font-mono-code text-[11px] text-[#ED102C]">{h.tag}</span>
                  <h3 className="font-heading mt-2 text-lg font-bold text-white">{h.title}</h3>
                  <p className="mt-2 text-sm text-zinc-400">{h.desc}</p>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 bg-white/[0.015] py-20">
          <div className="mx-auto max-w-[1260px] px-6 text-center">
            <h2 className="font-heading text-3xl font-extrabold text-white">Ready to partner with our team?</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400">
              Explore our {content.services.length}+ IT &amp; software services or talk to an engineering lead today.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href="/services" className="btn-crimson inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold">
                Explore Services <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="inline-flex items-center rounded-full border border-white/15 px-7 py-3 text-sm font-semibold text-white hover:border-[#ED102C]">
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer brand={content.brand} />
    </div>
  );
}
