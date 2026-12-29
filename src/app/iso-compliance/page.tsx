import React from "react";
import Link from "next/link";
import { ShieldCheck, ArrowRight, FileCheck2, Lock, Code2, ClipboardCheck, Scale } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

const DOCS = [
  { href: "/privacy-policy", icon: Scale, code: "DOC-01", title: "Privacy Policy", desc: "DPDP Act 2023 & GDPR-aligned data collection, usage, retention, cookies and user rights." },
  { href: "/data-security", icon: Lock, code: "DOC-02", title: "Data Security Policy", desc: "AES-256 encryption, TLS 1.3, RBAC, immutable backups, DR drills and incident response SLA." },
  { href: "/code-security", icon: Code2, code: "DOC-03", title: "Code Security Standard", desc: "OWASP Top 10 controls, SAST/DAST scanning, secret management, PR reviews and API security." },
  { href: "/development-sop", icon: FileCheck2, code: "DOC-04", title: "Development Precaution & Post-Caution SOP", desc: "Pre-development readiness, secure build gates, release checklists and post-launch monitoring." },
  { href: "/internal-audit", icon: ClipboardCheck, code: "DOC-05", title: "Internal Audit System", desc: "Quarterly ISO 9001 & 27001 audit schedules, non-conformance tracking and CAPA workflow." },
];

export default async function IsoCompliancePage() {
  const { content } = await getSiteContent();
  return (
    <div className="min-h-screen">
      <Navbar brandName={content.brand.name} tagline={content.brand.tagline} />
      <main>
        <PageHero
          crumb="ISO & Compliance"
          titleStart="ISO-Aligned"
          titleRed="Quality & Security"
          titleEnd="Governance."
          subtitle="AEVORA Technologies operates under formal Standard Operating Procedures (SOPs) aligned with ISO 9001:2015 (Quality Management) and ISO/IEC 27001:2022 (Information Security) under Ananta Infratech Solutions."
        />

        <section className="py-16">
          <div className="mx-auto max-w-[1320px] px-6">
            <div className="mb-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {[
                { badge: "ISO 9001:2015", title: "Quality Management", desc: "Documented SDLC, sprint QA gates, client sign-offs and continuous improvement." },
                { badge: "ISO/IEC 27001:2022", title: "Information Security", desc: "Risk assessments, least-privilege access, encryption and incident response controls." },
                { badge: "ISO 45001 / 14001", title: "Parent Group Alignment", desc: "Inherited from Ananta Infratech Solutions' safety and environmental discipline." },
                { badge: "DPDP Act 2023", title: "Privacy Readiness", desc: "Transparent consent, data minimization, breach notice and user erasure workflows." },
              ].map((c) => (
                <article key={c.badge} className="card-glass rounded-2xl p-6">
                  <ShieldCheck className="mb-3 h-7 w-7 text-[#ff062b]" />
                  <span className="font-mono-code text-[11px] font-semibold text-[#ff2a4a]">{c.badge}</span>
                  <h2 className="font-heading mt-1 text-lg font-bold text-white">{c.title}</h2>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">{c.desc}</p>
                </article>
              ))}
            </div>

            <h2 className="font-heading mb-6 text-2xl font-extrabold text-white">Governance &amp; Policy Documentation</h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {DOCS.map((d) => {
                const Icon = d.icon;
                return (
                  <Link key={d.href} href={d.href} className="card-glass group flex flex-col rounded-2xl p-6">
                    <div className="mb-4 flex items-center justify-between">
                      <Icon className="h-6 w-6 text-[#ff062b]" />
                      <span className="font-mono-code text-[10px] text-zinc-500">{d.code}</span>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-white group-hover:text-[#ff2a4a] transition-colors">
                      {d.title}
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-zinc-400">{d.desc}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#ff2a4a]">
                      Read full document <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer brand={content.brand} />
    </div>
  );
}
