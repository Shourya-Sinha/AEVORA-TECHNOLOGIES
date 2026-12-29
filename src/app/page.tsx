import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Globe, Layers, Sparkles, Cpu, Rocket } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero3DVisual from "@/components/Hero3DVisual";
import DataGlobe from "@/components/DataGlobe";
import GlassCard from "@/components/GlassCard";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { content } = await getSiteContent();
  const featuredServices = content.services.slice(0, 8);
  const featuredWork = content.projects.slice(0, 3);

  const marqueeItems = [
    "Custom Software",
    "Web & SaaS Platforms",
    "Mobile Apps (iOS & Android)",
    "ERP & CRM Systems",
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
        {/* HERO */}
        <section className="relative pt-36 pb-14 lg:pt-40">
          <div className="mx-auto grid max-w-[1260px] items-center gap-14 px-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <span className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#ED102C]/40 bg-[#ED102C]/10 px-4 py-1.5 text-xs font-medium text-rose-100">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#ED102C] shadow-[0_0_10px_#ED102C]" />
                {content.hero.badge}
              </span>

              <h1 className="font-heading text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[3.8rem]">
                {content.hero.titleStart}{" "}
                <span className="text-shimmer">{content.hero.titleHighlight}</span>{" "}
                {content.hero.titleEnd}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                {content.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href="/services"
                  className="btn-crimson inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
                >
                  {content.hero.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-white transition hover:border-[#ED102C] hover:bg-[#ED102C]/10"
                >
                  {content.hero.secondaryCta}
                </Link>
              </div>

              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-zinc-400">
                {content.hero.points.map((pt, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#ED102C]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hero 3D Visual — tilted card + wireframe cube + orbiting rings */}
            <div className="relative">
              <Hero3DVisual
                parentCompany={content.brand.parentCompany}
                serviceCount={content.services.length}
              />
            </div>
          </div>

          {/* MARQUEE */}
          <div className="mt-16 overflow-hidden border-y border-white/10 bg-white/[0.015] py-4">
            <div className="animate-marquee flex w-max gap-8 whitespace-nowrap font-heading text-sm font-semibold">
              {[...marqueeItems, ...marqueeItems].map((item, i) => (
                <span key={i} className="flex items-center gap-8 text-zinc-200">
                  {item}
                  <span className="text-[#ED102C]">/</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="py-12">
          <div className="mx-auto grid max-w-[1260px] gap-4 px-6 sm:grid-cols-2 lg:grid-cols-4">
            {content.stats.map((st, idx) => (
              <GlassCard key={idx} glow className="rounded-2xl px-5 py-7 text-center">
                <p className="font-heading text-3xl font-extrabold text-[#ED102C] sm:text-4xl">{st.value}</p>
                <p className="mt-1.5 text-sm text-zinc-400">{st.label}</p>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* ABOUT + 3D GLOBE */}
        <section className="py-20">
          <div className="mx-auto grid max-w-[1260px] items-center gap-12 px-6 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <p className="font-mono-code mb-3 text-xs uppercase tracking-[0.16em] text-[#ED102C]">
                {content.about.eyebrow}
              </p>
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {content.about.heading}
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-base">{content.about.paragraph1}</p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">{content.about.paragraph2}</p>

              {/* 3D layered feature chips */}
              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  { icon: Globe, label: "Global Delivery" },
                  { icon: Layers, label: "Full-Stack" },
                  { icon: Cpu, label: "AI-Ready" },
                  { icon: Rocket, label: "Fast Delivery" },
                  { icon: Sparkles, label: "Modern UX" },
                  { icon: Check, label: "Verified QA" },
                ].map((f, i) => {
                  const Icon = f.icon;
                  return (
                    <div
                      key={i}
                      className="card-glass flex items-center gap-2 rounded-xl p-3.5"
                      style={{ animation: `floatSlow ${5 + i}s ease-in-out infinite` }}
                    >
                      <Icon className="h-5 w-5 shrink-0 text-[#ED102C]" />
                      <span className="text-xs font-semibold text-white">{f.label}</span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#ED102C] hover:bg-[#ED102C]/10"
                >
                  More about AEVORA <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/process"
                  className="inline-flex items-center gap-2 rounded-full border border-[#ED102C]/35 bg-[#ED102C]/10 px-6 py-3 text-sm font-semibold text-[#ff4764] transition hover:bg-[#ED102C]/20"
                >
                  See Our Process
                </Link>
              </div>
            </div>

            {/* 3D Data-Network Globe */}
            <div className="relative flex min-h-[380px] items-center justify-center">
              <div className="absolute inset-0 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#ED102C]/8 via-transparent to-[#ED102C]/5" />
              <DataGlobe size={320} />
              <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between rounded-xl border border-white/10 bg-[#080303]/80 px-4 py-2.5 backdrop-blur-md">
                <span className="font-mono-code text-[10px] uppercase tracking-wider text-zinc-400">
                  {content.brand.location} · Live Data Nodes
                </span>
                <span className="font-mono-code text-[10px] text-[#ff4764]">● Data Flow Active</span>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED SERVICES */}
        <section className="border-y border-white/10 bg-white/[0.015] py-20">
          <div className="mx-auto max-w-[1260px] px-6">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="font-mono-code mb-2 text-xs uppercase tracking-[0.16em] text-[#ED102C]">
                  Services · {content.services.length}+ capabilities
                </p>
                <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Built for every layer of your tech stack
                </h2>
              </div>
              <Link
                href="/services"
                className="btn-crimson inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                View all {content.services.length} services <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {featuredServices.map((s) => {
                const illust =
                  s.category === "Mobile"
                    ? "mobile"
                    : s.category === "Cloud"
                    ? "cloud"
                    : s.category === "AI & Data"
                    ? "ai"
                    : s.category === "Security"
                    ? "security"
                    : s.category === "Design & Growth"
                    ? "design"
                    : s.category === "Enterprise"
                    ? "database"
                    : "software";
                return (
                  <GlassCard key={s.id} illustration={illust as never} className="flex flex-col rounded-2xl p-5">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono-code text-xs text-[#ED102C]">{s.number}</span>
                      <span className="font-mono-code rounded-full border border-white/10 bg-[#080303]/40 px-2.5 py-0.5 text-[10px] uppercase text-zinc-400">
                        {s.category}
                      </span>
                    </div>
                    <h3 className="font-heading mb-2 text-base font-bold text-white">{s.title}</h3>
                    <p className="mb-4 flex-1 text-xs leading-relaxed text-zinc-400">{s.description}</p>
                    <div className="flex items-center justify-between border-t border-white/10 pt-3">
                      <span className="font-mono-code text-[11px] text-white">{s.price}</span>
                      <Link
                        href={`/contact?service=${encodeURIComponent(s.title)}`}
                        className="text-xs font-semibold text-[#ff2a4a] hover:underline"
                      >
                        Enquire →
                      </Link>
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* WORK PREVIEW */}
        <section className="py-20">
          <div className="mx-auto max-w-[1260px] px-6">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="font-mono-code mb-2 text-xs uppercase tracking-[0.16em] text-[#ED102C]">Selected Work</p>
                <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Platforms engineered to perform
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white hover:border-[#ED102C]"
              >
                All case studies <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {featuredWork.map((p, idx) => {
                const illust =
                  p.category === "Mobile Apps"
                    ? "mobile"
                    : p.category === "AI & Cloud"
                    ? "cloud"
                    : p.category === "ERP & CRM"
                    ? "database"
                    : "software";
                return (
                  <GlassCard key={p.id} illustration={illust as never} glow className="overflow-hidden rounded-2xl">
                    <div
                      className="relative flex h-32 items-end justify-between border-b border-white/10 p-5"
                      style={{
                        background:
                          idx % 2 === 0
                            ? "linear-gradient(135deg, #1b0005 0%, #4d000e 60%, #0c0c10 100%)"
                            : "linear-gradient(135deg, #0d0d12 0%, #660013 60%, #140004 100%)",
                      }}
                    >
                      {/* floating 3D layer accent */}
                      <div
                        className="absolute -right-6 -top-6 h-24 w-24 rounded-full border border-[#ED102C]/30"
                        style={{ animation: `floatSlow ${5 + idx}s ease-in-out infinite` }}
                      />
                      <span className="font-mono-code relative rounded bg-[#ED102C]/90 px-2.5 py-1 text-[10px] font-semibold text-white">
                        {p.badge}
                      </span>
                      <span className="font-heading relative text-lg font-extrabold text-white">{p.metric}</span>
                    </div>
                    <div className="p-5">
                      <h3 className="font-heading text-base font-bold text-white">{p.title}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-400">{p.description}</p>
                      <p className="font-mono-code mt-3 text-[11px] text-[#ff2a4a]">{p.stack}</p>
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="border-y border-white/10 bg-white/[0.015] py-20">
          <div className="mx-auto max-w-[1260px] px-6">
            <p className="font-mono-code mb-2 text-xs uppercase tracking-[0.16em] text-[#ED102C]">Client perspective</p>
            <h2 className="font-heading mb-10 text-3xl font-extrabold tracking-tight text-white">
              Why teams stay with AEVORA
            </h2>
            <div className="grid gap-5 md:grid-cols-3">
              {content.testimonials.map((t, i) => (
                <GlassCard key={t.id} illustration={["globe", "code", "ai"][i % 3] as never} className="flex flex-col justify-between rounded-2xl p-6">
                  <p className="text-sm leading-relaxed text-zinc-200">“{t.quote}”</p>
                  <footer className="mt-5 border-t border-white/10 pt-3 text-xs text-zinc-400">
                    <strong className="block text-white">{t.role}</strong>
                    {t.company}
                  </footer>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="mx-auto max-w-4xl px-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#ED102C]/40 bg-gradient-to-br from-[#ED102C]/15 via-[#140005]/60 to-[#0a0a0d] px-8 py-14 text-center shadow-[0_0_80px_-30px_rgba(237,16,44,0.45)]">
              {/* 3D accent orbit */}
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-dashed border-[#ED102C]/30"
                style={{ animation: "floatSlow 8s ease-in-out infinite" }}
              />
              <div
                className="pointer-events-none absolute -bottom-12 -left-12 h-48 w-48 rounded-full border border-[#ED102C]/20"
                style={{ animation: "floatSlow 7s ease-in-out infinite -2s" }}
              />
              <div className="relative">
                <p className="font-mono-code mb-3 text-xs uppercase tracking-[0.16em] text-[#ff2a4a]">Start your project</p>
                <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Ready to build something sharp, fast and scalable?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-sm text-zinc-300 sm:text-base">
                  Share your requirements or schedule a discovery call with our engineering leads.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3.5">
                  <Link
                    href="/contact"
                    className="btn-crimson inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold"
                  >
                    Start a conversation <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white hover:border-[#ED102C]"
                  >
                    Browse {content.services.length}+ services
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer brand={content.brand} />
    </div>
  );
}
