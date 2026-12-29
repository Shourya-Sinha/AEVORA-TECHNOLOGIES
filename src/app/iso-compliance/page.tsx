import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Lock, Code2, FileCheck2, ClipboardCheck, Scale, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import GlassCard from "@/components/GlassCard";
import { getSiteContent } from "@/lib/db";
import { INTERNAL_DOCUMENTS } from "@/lib/policyMeta";

export const dynamic = "force-dynamic";

const PUBLIC_POLICIES = [
  { href: "/privacy-policy", icon: Scale, code: "AEV-PRV-001", title: "Privacy Policy", illust: "globe" as const },
  { href: "/quality-policy", icon: ShieldCheck, code: "AEV-QMS-006", title: "Quality Policy", illust: "software" as const },
  { href: "/information-security-policy", icon: Lock, code: "AEV-ISMS-007", title: "Information Security Policy", illust: "security" as const },
  { href: "/data-security", icon: Lock, code: "AEV-SEC-002", title: "Data Security Policy", illust: "security" as const },
  { href: "/data-retention-policy", icon: ClipboardCheck, code: "AEV-DATA-009", title: "Data Retention Policy", illust: "database" as const },
  { href: "/acceptable-use-policy", icon: FileCheck2, code: "AEV-IT-010", title: "Acceptable Use Policy", illust: "code" as const },
  { href: "/business-continuity", icon: ShieldCheck, code: "AEV-BCP-008", title: "Business Continuity Policy", illust: "cloud" as const },
  { href: "/supplier-security-policy", icon: ShieldCheck, code: "AEV-SUP-011", title: "Supplier Security Policy", illust: "database" as const },
];

const ENGINEERING = [
  { href: "/code-security", icon: Code2, code: "AEV-DEV-003", title: "Secure Coding Standard", illust: "code" as const },
  { href: "/development-sop", icon: FileCheck2, code: "AEV-SOP-004", title: "Development SOP", illust: "software" as const },
];

const GOVERNANCE = [
  { href: "/internal-audit", icon: ClipboardCheck, code: "AEV-AUD-005", title: "Internal Audit Overview", illust: "globe" as const },
  { href: "/contact", icon: ShieldCheck, code: "—", title: "Compliance Contact", illust: "cloud" as const },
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
          subtitle="AEVORA Technologies operates under documented Standard Operating Procedures (SOPs) aligned with ISO 9001:2026 (Quality Management) and ISO/IEC 27001:2022, incl. Amendment 1:2024 (Information Security) — both currently in implementation."
        />

        <section className="py-16">
          <div className="mx-auto max-w-[1320px] px-6">
            {/* Implementation status banner */}
            <GlassCard glow className="mb-12 rounded-2xl p-7">
              <div className="flex flex-wrap items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#ff062b]/15 text-[#ff062b]">
                  <Clock className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h2 className="font-heading text-xl font-bold text-white">Implementation Status</h2>
                  <ul className="mt-3 grid gap-2 text-sm text-zinc-300 sm:grid-cols-2">
                    <li className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#ff062b]" />
                      <strong className="text-white">ISO 9001:2026</strong> — implementation in progress
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#ff062b]" />
                      <strong className="text-white">ISO/IEC 27001:2022</strong> (incl. Amendment 1:2024) — implementation in progress
                    </li>
                  </ul>
                  <p className="mt-3 text-xs text-zinc-500">
                    Certificate details and accreditation information will be published after successful
                    certification. AEVORA Technologies and Ananta Infratech Solutions do not currently claim
                    ISO certification.
                  </p>
                </div>
              </div>
            </GlassCard>

            {/* Public policies */}
            <h2 className="font-heading mb-6 text-2xl font-extrabold text-white">Public Policies</h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {PUBLIC_POLICIES.map((d) => {
                const Icon = d.icon;
                return (
                  <GlassCard key={d.href} illustration={d.illust} className="rounded-2xl p-6">
                    <Link href={d.href} className="flex flex-col">
                      <div className="mb-4 flex items-center justify-between">
                        <Icon className="h-6 w-6 text-[#ff062b]" />
                        <span className="font-mono-code text-[10px] text-zinc-500">{d.code}</span>
                      </div>
                      <h3 className="font-heading text-sm font-bold text-white">
                        {d.title}
                      </h3>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#ff2a4a]">
                        Read <ArrowRight className="h-3 w-3" />
                      </span>
                    </Link>
                  </GlassCard>
                );
              })}
            </div>

            {/* Engineering Governance */}
            <h2 className="font-heading mb-6 mt-12 text-2xl font-extrabold text-white">Engineering Governance</h2>
            <div className="grid gap-5 md:grid-cols-2">
              {ENGINEERING.map((d) => {
                const Icon = d.icon;
                return (
                  <GlassCard key={d.href} illustration={d.illust} className="rounded-2xl p-6">
                    <Link href={d.href} className="flex flex-col">
                      <div className="mb-4 flex items-center justify-between">
                        <Icon className="h-6 w-6 text-[#ff062b]" />
                        <span className="font-mono-code text-[10px] text-zinc-500">{d.code}</span>
                      </div>
                      <h3 className="font-heading text-sm font-bold text-white">
                        {d.title}
                      </h3>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#ff2a4a]">
                        Read <ArrowRight className="h-3 w-3" />
                      </span>
                    </Link>
                  </GlassCard>
                );
              })}
            </div>

            {/* Governance */}
            <h2 className="font-heading mb-6 mt-12 text-2xl font-extrabold text-white">Governance &amp; Compliance</h2>
            <div className="grid gap-5 md:grid-cols-2">
              {GOVERNANCE.map((d) => {
                const Icon = d.icon;
                return (
                  <GlassCard key={d.href} illustration={d.illust} className="rounded-2xl p-6">
                    <Link href={d.href} className="flex flex-col">
                      <div className="mb-4 flex items-center justify-between">
                        <Icon className="h-6 w-6 text-[#ff062b]" />
                        <span className="font-mono-code text-[10px] text-zinc-500">{d.code}</span>
                      </div>
                      <h3 className="font-heading text-sm font-bold text-white">
                        {d.title}
                      </h3>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#ff2a4a]">
                        Read <ArrowRight className="h-3 w-3" />
                      </span>
                    </Link>
                  </GlassCard>
                );
              })}
            </div>

            {/* Internal documents note */}
            <GlassCard illustration="globe" className="mt-12 rounded-2xl p-7">
              <div className="flex items-start gap-3">
                <ClipboardCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#ff062b]" />
                <div>
                  <h2 className="font-heading text-lg font-bold text-white">Internal-Only Documents</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                    The following controlled documents are maintained internally and made available to
                    auditors on request. They are <strong className="text-white">not</strong> published on the
                    public website:
                  </p>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {INTERNAL_DOCUMENTS.map((doc) => (
                      <div
                        key={doc.id}
                        className="flex items-center justify-between rounded-lg border border-white/10 bg-[#08080b]/50 px-3 py-2 text-xs"
                      >
                        <span className="font-mono-code text-[#ff062b]">{doc.id}</span>
                        <span className="text-zinc-300">{doc.name}</span>
                      </div>
                    ))}
                  </div>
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
