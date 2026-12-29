import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroExperience from "@/components/HeroExperience";
import Reveal from "@/components/Reveal";
import ServicesExperience from "@/components/ServicesExperience";
import TechArchitecture from "@/components/TechArchitecture";
import PortfolioRail from "@/components/PortfolioRail";
import ContactScene from "@/components/ContactScene";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { content } = await getSiteContent();
  const featuredServices = content.services.slice(0, 12);
  const featuredWork = content.projects.slice(0, 4);

  const marquee = [
    "Custom Software",
    "Web & SaaS Platforms",
    "Mobile Apps",
    "ERP & CRM",
    "AI & LLM Automation",
    "Cloud & DevOps",
    "Cybersecurity & VAPT",
    "Data & BI Analytics",
    "UI / UX Design",
    "Managed IT & AMC",
  ];

  return (
    <div className="min-h-screen">
      <Navbar brandName={content.brand.name} tagline={content.brand.tagline} />

      <main>
        {/* HERO — full-screen cinematic 3D environment */}
        <HeroExperience
          badge={content.hero.badge}
          titleStart={content.hero.titleStart}
          titleHighlight={content.hero.titleHighlight}
          titleEnd={content.hero.titleEnd}
          subtitle={content.hero.subtitle}
          primaryCta={content.hero.primaryCta}
          secondaryCta={content.hero.secondaryCta}
          points={content.hero.points}
        />

        {/* ARCHITECTURAL INDEX MARQUEE */}
        <div className="relative border-y border-white/10 py-5">
          <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-heading text-sm font-semibold">
            {[...marquee, ...marquee].map((item, i) => (
              <span key={i} className="flex items-center gap-10 text-zinc-200">
                {item}
                <span className="text-[#ED102C]">/</span>
              </span>
            ))}
          </div>
        </div>

        {/* STATS — oversized typographic, no cards */}
        <section className="py-24">
          <div className="mx-auto max-w-[1320px] px-6">
            <Reveal variant="clip" className="sec-num -ml-2 mb-8">
              00
            </Reveal>
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {content.stats.map((st, idx) => (
                <Reveal key={idx} variant="up" delay={idx * 90}>
                  <p className="type-display text-5xl text-[#ED102C] sm:text-6xl lg:text-7xl">
                    {st.value}
                  </p>
                  <p className="mt-2 max-w-[180px] text-xs leading-relaxed text-[#807777]">
                    {st.label}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT — full-width editorial, oversized typography + layered geometry */}
        <section className="relative py-24">
          <div className="mx-auto max-w-[1320px] px-6">
            <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr]">
              <Reveal variant="up">
                <span className="index-rail block text-[#FF3048]">/ WHO — AEVORA</span>
                <h2 className="type-display mt-4 max-w-4xl text-3xl leading-[0.98] sm:text-4xl lg:text-5xl">
                  {content.about.heading}
                </h2>
                <div className="mt-8 space-y-5 text-sm leading-relaxed text-[#B9B0B0] sm:text-base">
                  <p>{content.about.paragraph1}</p>
                  <p>{content.about.paragraph2}</p>
                </div>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Link
                    href="/about"
                    className="magnetic a-btn text-sm"
                  >
                    More about AEVORA <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/process"
                    className="magnetic inline-flex items-center gap-2 border-b border-[rgba(237,16,44,0.4)] pb-1 text-sm font-semibold text-white transition hover:border-[#ED102C]"
                  >
                    Our process <ArrowUpRight className="h-4 w-4 text-[#FF3048]" />
                  </Link>
                </div>
              </Reveal>

              {/* Layered geometric composition of highlights */}
              <div className="relative flex flex-col gap-4">
                {content.about.highlights.map((h, i) => (
                  <Reveal
                    key={h.tag}
                    variant="right"
                    delay={i * 90}
                    className="group relative border-l-2 border-[#ED102C] pl-5 transition-colors hover:bg-[#ED102C]/5"
                  >
                    <span className="index-rail block text-[#807777]">{h.tag}</span>
                    <h3 className="type-display mt-1 text-lg">{h.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#B9B0B0]">{h.desc}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES — interactive typography-driven */}
        <ServicesExperience services={featuredServices} total={content.services.length} />

        {/* TECHNOLOGY — connected architecture visualization */}
        <TechArchitecture />

        {/* PORTFOLIO — cinematic horizontal rail */}
        <PortfolioRail projects={featuredWork} />

        {/* TESTIMONIALS — typographic narrative */}
        <section className="relative py-24">
          <div className="mx-auto max-w-[1320px] px-6">
            <Reveal variant="clip">
              <span className="index-rail block text-[#FF3048]">/ VOICES</span>
            </Reveal>
            <h2 className="type-display mt-4 mb-14 max-w-4xl text-4xl sm:text-5xl lg:text-6xl">
              Why teams <span className="type-red">stay</span> with AEVORA
            </h2>
            <div className="grid gap-px overflow-hidden border border-white/10 sm:grid-cols-3">
              {content.testimonials.map((t, i) => (
                <Reveal key={t.id} variant="up" delay={i * 100} className="bg-[#0c0303] p-7">
                  <p className="text-base leading-relaxed text-[#B9B0B0]">&ldquo;{t.quote}&rdquo;</p>
                  <footer className="mt-6 border-t border-white/10 pt-3">
                    <strong className="block font-heading text-sm font-bold text-white">{t.role}</strong>
                    <span className="text-xs text-[#807777]">{t.company}</span>
                  </footer>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT — immersive final scene with integrated form */}
        <ContactScene brand={content.brand} />
      </main>

      <Footer brand={content.brand} />
    </div>
  );
}
