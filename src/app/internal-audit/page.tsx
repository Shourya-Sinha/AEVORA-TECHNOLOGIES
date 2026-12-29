import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

const AUDIT_SCHEDULE = [
  { freq: "QUARTERLY", title: "Security & Access Audit", desc: "Reviews user access rights, MFA enforcement, access logs and offboarded accounts across all systems." },
  { freq: "BI-ANNUAL", title: "Quality Audit", desc: "Samples active projects to verify SRS compliance, code review coverage, testing evidence and release sign-offs." },
  { freq: "ANNUAL", title: "DR Drill & Management Review", desc: "Runs a backup restore drill, refreshes the risk register, updates policies and reviews overall compliance posture." },
];

const METHODOLOGY = [
  { n: "01", t: "Plan & Scope", d: "An internal audit plan is prepared defining scope, criteria, frequency and the responsible auditor for each review." },
  { n: "02", t: "Evidence Collection", d: "Documentation, access logs, test evidence and process records are collected against the applicable ISO criteria." },
  { n: "03", t: "Finding Recording", d: "Findings are logged with a severity rating (Minor, Major, Observation) and supporting evidence, without exposing sensitive internals." },
  { n: "04", t: "Corrective Action (CAPA)", d: "A root-cause analysis (5-Why) is performed, an owner and deadline are assigned, and the corrective action is tracked to closure." },
  { n: "05", t: "Verification & Closure", d: "The auditor re-tests the evidence to confirm the corrective action is effective before closing the finding." },
];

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
          titleEnd="Methodology & CAPA"
          subtitle="Document ID: AEV-AUD-005 · This page describes AEVORA's audit methodology and corrective-action process. Complete audit reports are kept internally."
        />
        <section className="py-16">
          <div className="mx-auto max-w-5xl space-y-8 px-6">
            <div className="card-glass rounded-2xl p-7">
              <h2 className="font-heading text-xl font-bold text-white">Audit Methodology</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                AEVORA Technologies runs a structured internal audit programme to verify that our quality and
                security processes are followed consistently. Audits assess process compliance and control
                effectiveness — actual audit reports, findings logs and evidence are maintained as confidential
                internal records and are not published here.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {AUDIT_SCHEDULE.map((a) => (
                <article key={a.title} className="card-glass rounded-2xl p-6">
                  <span className="font-mono-code rounded-full border border-[#ff062b]/40 bg-[#ff062b]/10 px-3 py-0.5 text-[10px] text-[#ff4764]">
                    {a.freq}
                  </span>
                  <h2 className="font-heading mt-3 text-lg font-bold text-white">{a.title}</h2>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">{a.desc}</p>
                </article>
              ))}
            </div>

            <div>
              <h2 className="font-heading mb-5 text-2xl font-extrabold text-white">Corrective Action Workflow</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {METHODOLOGY.map((step) => (
                  <article key={step.n} className="card-glass rounded-2xl p-5">
                    <span className="font-heading text-2xl font-extrabold text-[#ff062b]">{step.n}</span>
                    <h3 className="font-heading mt-1 text-sm font-bold text-white">{step.t}</h3>
                    <p className="mt-1 text-xs text-zinc-400">{step.d}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="card-glass rounded-2xl p-7">
              <p className="text-sm leading-relaxed text-zinc-400">
                <strong className="text-white">Confidentiality note:</strong> Complete internal audit reports,
                the risk assessment register, the Statement of Applicability and raw evidence are retained in
                AEVORA's controlled ISO documentation repository and are available to auditors on request.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer brand={content.brand} />
    </div>
  );
}
