import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function InternalAuditPage() {
  const { content } = await getSiteContent();
  return (
    <div className="min-h-screen">
      <Navbar brandName={content.brand.name} tagline={content.brand.tagline} />
      <main>
        <PageHero
          crumb="Internal Audit"
          titleStart="Internal"
          titleRed="Audit System"
          titleEnd="& CAPA Governance"
          subtitle="Document ID: AEV-AUD-005 · Structured internal audits ensuring continuous compliance with ISO 9001:2015 and ISO/IEC 27001:2022."
        />
        <section className="py-16">
          <div className="mx-auto max-w-5xl space-y-6 px-6">
            <div className="grid gap-5 md:grid-cols-3">
              {[
                { freq: "QUARTERLY", title: "Security & Access Audit", desc: "Review GitHub, cloud IAM, database users, MFA enforcement and revoked employee access." },
                { freq: "BI-ANNUAL", title: "ISO 9001 Quality Audit", desc: "Sample active projects for SRS compliance, PR reviews, test evidence, staging sign-offs and handover dossiers." },
                { freq: "ANNUAL", title: "DR & Management Review", desc: "Full backup restore drill, risk register refresh, policy updates and executive sign-off for ISO readiness." },
              ].map((a) => (
                <article key={a.title} className="card-glass rounded-2xl p-6">
                  <span className="font-mono-code rounded-full border border-[#ff062b]/40 bg-[#ff062b]/10 px-3 py-0.5 text-[10px] text-[#ff4764]">
                    {a.freq}
                  </span>
                  <h2 className="font-heading mt-3 text-lg font-bold text-white">{a.title}</h2>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">{a.desc}</p>
                </article>
              ))}
            </div>

            <article className="card-glass rounded-2xl p-7">
              <h2 className="font-heading text-xl font-bold text-white">Non-Conformance &amp; CAPA Workflow</h2>
              <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { n: "01", t: "Identify", d: "Log audit finding with severity (Minor / Major / Observation) and evidence." },
                  { n: "02", t: "Root Cause", d: "Perform 5-Why analysis to locate the underlying process or control gap." },
                  { n: "03", t: "Corrective Action", d: "Assign an owner and deadline to patch the issue and update SOP documentation." },
                  { n: "04", t: "Verify & Close", d: "Re-audit evidence to confirm effectiveness before closing the finding." },
                ].map((step) => (
                  <li key={step.n} className="rounded-xl border border-white/10 bg-[#08080b] p-4">
                    <span className="font-heading text-2xl font-extrabold text-[#ff062b]">{step.n}</span>
                    <h3 className="font-heading mt-1 text-sm font-bold text-white">{step.t}</h3>
                    <p className="mt-1 text-xs text-zinc-400">{step.d}</p>
                  </li>
                ))}
              </ol>
            </article>
          </div>
        </section>
      </main>
      <Footer brand={content.brand} />
    </div>
  );
}
