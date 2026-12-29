import React from "react";
import { MapPin, Briefcase, X, Users, Sparkles, Building2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import GlassCard from "@/components/GlassCard";
import { getSiteContent } from "@/lib/db";

const JOB_ILLUST = ["software", "mobile", "ai", "cloud", "security"] as const;

export const dynamic = "force-dynamic";

export default async function CareersPage() {
  const { content } = await getSiteContent();

  return (
    <div className="min-h-screen">
      <Navbar brandName={content.brand.name} tagline={content.brand.tagline} />
      <main>
        <PageHero
          crumb="Careers"
          titleStart="Strong talent,"
          titleRed="together."
          subtitle="Our team is fully built out. Every position below has been successfully filled by strong engineers, designers and architects who ship high-impact products for AEVORA Technologies."
        />

        {/* Hiring status banner */}
        <section className="py-12">
            <div className="mx-auto max-w-4xl px-6">
              <GlassCard glow className="rounded-2xl p-8 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ff062b]/15 text-[#ff062b]">
                  <Users className="h-7 w-7" />
                </div>
                <h2 className="font-heading text-2xl font-extrabold text-white">All Positions — Hired &amp; Closed</h2>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
                  We are pleased to share that all open roles at AEVORA Technologies have been filled with
                  strong, experienced talent. Our core engineering, design, cloud, security and AI teams are
                  now fully staffed and actively delivering for clients.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-green-400/30 bg-green-400/10 px-4 py-1.5 text-xs font-semibold text-green-300">
                    ● Recruitment: Closed
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff062b]/35 bg-[#ff062b]/10 px-4 py-1.5 text-xs font-semibold text-[#ff4764]">
                    ● Team: Fully Staffed
                  </span>
                </div>
              </GlassCard>
            </div>
        </section>

        {/* Job list (non-clickable, hired status) */}
        <section className="py-8">
          <div className="mx-auto max-w-[1000px] space-y-4 px-6">
            <p className="font-mono-code mb-2 text-xs uppercase tracking-[0.16em] text-zinc-500">
              Recently Filled Roles
            </p>
            {content.careers.map((job, i) => (
              <GlassCard
                key={job.id}
                illustration={JOB_ILLUST[i % JOB_ILLUST.length]}
                className="flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="mb-2 flex items-center gap-2.5">
                    <span className="font-mono-code rounded-full border border-[#ff062b]/35 bg-[#ff062b]/10 px-3 py-0.5 text-[10px] uppercase text-[#ff4764]">
                      {job.department}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-green-400/25 bg-green-400/10 px-2.5 py-0.5 text-[10px] font-semibold text-green-300">
                      <Sparkles className="h-3 w-3" /> HIRED
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-white">{job.title}</h3>
                  <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">{job.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-4 text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#ff062b]" /> {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="h-3.5 w-3.5 text-[#ff062b]" /> {job.type}
                    </span>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#050507]/40 px-4 py-2.5 text-xs font-semibold text-zinc-400">
                    <X className="h-3.5 w-3.5 text-zinc-500" /> Position Closed
                  </span>
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* Why AEVORA section */}
        <section className="py-16">
          <div className="mx-auto max-w-4xl px-6">
            <GlassCard illustration="globe" className="rounded-2xl p-7">
              <div className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-6 w-6 shrink-0 text-[#ff062b]" />
                <div>
                  <h2 className="font-heading text-lg font-bold text-white">A fully-built team of specialists</h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    AEVORA Technologies was built by assembling a tight team of React, Next.js, Mobile, Cloud,
                    AI and Security specialists who care about clean architecture, verifiable delivery and
                    real client outcomes. With all core positions filled, we are focused entirely on delivery
                    quality rather than backfilling. When future growth opportunities open, we will post them
                    on this page first.
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>
      </main>
      <Footer brand={content.brand} />
    </div>
  );
}
