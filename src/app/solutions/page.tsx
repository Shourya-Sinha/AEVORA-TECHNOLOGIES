import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import GlassCard from "@/components/GlassCard";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

const SOLUTIONS = [
  {
    code: "SOL-01",
    title: "Digital Transformation Suite",
    desc: "Replace fragmented spreadsheets, paper approvals and siloed tools with one connected cloud-native operating platform tailored to your organization.",
    outcomes: ["Unified customer & ops portals", "Automated approval workflows", "Executive BI dashboards", "Role-based access & audit trails"],
    illust: "software" as const,
  },
  {
    code: "SOL-02",
    title: "Enterprise ERP & CRM Blueprint",
    desc: "End-to-end procurement, inventory, GST billing, HR/payroll and sales CRM systems modeled directly on real-world enterprise operations.",
    outcomes: ["Lead-to-cash automation", "Multi-branch inventory sync", "Vendor & PO lifecycle", "Real-time P&L visibility"],
    illust: "database" as const,
  },
  {
    code: "SOL-03",
    title: "AI & Intelligent Automation Lab",
    desc: "Private RAG copilots, automated document/tender parsing, OCR invoicing and LLM workflow agents deployed securely on your own infrastructure.",
    outcomes: ["Zero-leakage private LLMs", "70%+ faster document review", "WhatsApp & web AI assistants", "Automated ticket triage"],
    illust: "ai" as const,
  },
  {
    code: "SOL-04",
    title: "Cloud Modernization & DevOps",
    desc: "Migrate legacy servers to resilient AWS, Azure or GCP architectures with Docker, Kubernetes, Infrastructure as Code and automated CI/CD.",
    outcomes: ["Zero-downtime cutovers", "Up to 35% cloud cost savings", "Auto-scaling microservices", "24/7 observability & alerting"],
    illust: "cloud" as const,
  },
  {
    code: "SOL-05",
    title: "Cybersecurity & Compliance Shield",
    desc: "Proactive VAPT audits, API hardening, encrypted backups, disaster recovery drills and compliance readiness for ISO 27001, SOC 2 and DPDP.",
    outcomes: ["OWASP Top 10 remediation", "Immutable cloud backups", "Zero-trust network policies", "Continuous threat monitoring"],
    illust: "security" as const,
  },
  {
    code: "SOL-06",
    title: "Omnichannel Customer Experience",
    desc: "Blazing-fast web storefronts, native Android/iOS apps, headless CMS and unified WhatsApp + web chat desks built for maximum conversion.",
    outcomes: ["99+ Lighthouse performance", "Shared support inbox", "Cross-platform mobile apps", "Technical SEO foundation"],
    illust: "mobile" as const,
  },
];

export default async function SolutionsPage() {
  const { content } = await getSiteContent();
  return (
    <div className="min-h-screen">
      <Navbar brandName={content.brand.name} tagline={content.brand.tagline} />
      <main>
        <PageHero
          crumb="Solutions"
          titleStart="End-to-end"
          titleRed="Enterprise Solutions"
          titleEnd="built for impact."
          subtitle="Pre-architected solution tracks combining multiple AEVORA services into one cohesive, outcome-driven program."
        />

        <section className="py-16">
          <div className="mx-auto grid max-w-[1320px] gap-6 px-6 md:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map((sol) => (
              <GlassCard key={sol.code} illustration={sol.illust} className="flex flex-col rounded-2xl p-7">
                <span className="font-mono-code mb-3 text-xs font-semibold text-[#ED102C]">{sol.code}</span>
                <h2 className="font-heading text-xl font-bold text-white">{sol.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">{sol.desc}</p>
                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                  {sol.outcomes.map((o) => (
                    <li key={o} className="flex items-center gap-2 text-xs text-zinc-200">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#ED102C]" />
                      {o}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/contact?service=${encodeURIComponent(sol.title)}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#ff2a4a] hover:gap-2.5 transition-all"
                >
                  Request architecture brief <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </GlassCard>
            ))}
          </div>
        </section>
      </main>
      <Footer brand={content.brand} />
    </div>
  );
}
