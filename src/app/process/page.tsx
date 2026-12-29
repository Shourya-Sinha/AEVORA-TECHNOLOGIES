import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import GlassCard from "@/components/GlassCard";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

const PHASES = [
  {
    num: "01",
    title: "Discovery & Technical Scoping",
    desc: "We audit your goals, user journeys, legacy data and constraints, then produce a clear written SRS, architecture blueprint and milestone schedule.",
    artifacts: ["Written SRS", "System Architecture", "Fixed/Sprint Estimate"],
    illust: "globe" as const,
  },
  {
    num: "02",
    title: "UI/UX Design & Interactive Prototype",
    desc: "High-fidelity dark/light Figma interfaces, component tokens and clickable prototypes validated with stakeholders before engineering starts.",
    artifacts: ["Wireframes", "Design System", "Clickable Prototype"],
    illust: "design" as const,
  },
  {
    num: "03",
    title: "Agile Sprint Engineering",
    desc: "Two-week delivery sprints with live staging links, code reviews, automated unit/API tests and honest weekly status reports.",
    artifacts: ["Git Repositories", "Staging Demos", "Weekly Risk Register"],
    illust: "code" as const,
  },
  {
    num: "04",
    title: "Security Hardening & Launch",
    desc: "Load testing, OWASP security checks, UAT sign-off, zero-downtime CI/CD deployment and complete runbook handover.",
    artifacts: ["VAPT Checklist", "UAT Sign-off", "Deployment Docs"],
    illust: "security" as const,
  },
  {
    num: "05",
    title: "Managed Support & Continuous Growth",
    desc: "24/7 uptime monitoring, automated encrypted backups, SLA-backed helpdesk and ongoing feature evolution.",
    artifacts: ["99.9% Uptime SLA", "Backup Drills", "Monthly Health Report"],
    illust: "cloud" as const,
  },
];

export default async function ProcessPage() {
  const { content } = await getSiteContent();
  return (
    <div className="min-h-screen">
      <Navbar brandName={content.brand.name} tagline={content.brand.tagline} />
      <main>
        <PageHero
          crumb="Process"
          titleStart="Our 5-stage"
          titleRed="engineering method"
          titleEnd="built for zero surprises."
          subtitle="Adapted from Ananta Infratech Solutions' nine-year standard of accountable delivery — brought into modern software engineering."
        />

        <section className="py-16">
          <div className="mx-auto max-w-[1100px] space-y-5 px-6">
            {PHASES.map((p) => (
              <GlassCard key={p.num} illustration={p.illust} className="grid gap-6 rounded-2xl p-7 md:grid-cols-[120px_1fr_240px] md:items-center">
                <span className="font-heading text-5xl font-extrabold text-[#ff062b]">{p.num}</span>
                <div>
                  <h2 className="font-heading text-xl font-bold text-white">{p.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{p.desc}</p>
                </div>
                <div className="flex flex-wrap gap-2 md:justify-end">
                  {p.artifacts.map((a) => (
                    <span
                      key={a}
                      className="font-mono-code rounded-full border border-[#ff062b]/35 bg-[#ff062b]/10 px-3 py-1 text-[10px] text-[#ff4764]"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link href="/contact" className="btn-crimson inline-flex rounded-full px-8 py-3.5 text-sm font-semibold">
              Start Phase 01 Discovery →
            </Link>
          </div>
        </section>
      </main>
      <Footer brand={content.brand} />
    </div>
  );
}
