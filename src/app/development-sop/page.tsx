import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

const STAGES = [
  {
    phase: "STAGE 01 · PRE-DEVELOPMENT PRECAUTIONS",
    items: [
      "Signed written scope (SRS), acceptance criteria & data classification sheet.",
      "NDA & IP ownership agreement executed with client and engineering team.",
      "Threat modeling & architecture blueprint reviewed for single points of failure.",
      "Separate dev, staging and production environments provisioned with zero shared credentials.",
    ],
  },
  {
    phase: "STAGE 02 · DURING DEVELOPMENT CONTROLS",
    items: [
      "Feature-branch workflow with mandatory Pull Request reviews and CI type/lint checks.",
      "Strict schema validation (Zod/Mongoose) for every API request and database write.",
      "No production client data copied to local developer laptops — synthetic seed data only.",
      "Bi-weekly staging demos with documented client feedback and risk register updates.",
    ],
  },
  {
    phase: "STAGE 03 · PRE-RELEASE QUALITY GATES",
    items: [
      "Full functional QA, responsive/mobile verification and API regression suite pass.",
      "Dependency CVE audit, secret scan and OWASP Top 10 checklist sign-off.",
      "Database backup snapshot taken immediately before any schema migration or deployment.",
      "Verified rollback plan tested so production can revert cleanly within minutes if needed.",
    ],
  },
  {
    phase: "STAGE 04 · POST-DEVELOPMENT POST-CAUTIONS",
    items: [
      "24/7 uptime, latency and error-rate monitoring active with instant alert routing.",
      "30-day hypercare window covering rapid bug triage and performance tuning.",
      "Complete handover dossier: architecture diagrams, runbooks, env variable map & API docs.",
      "Post-project retrospective capturing lessons learned into the next ISO improvement cycle.",
    ],
  },
];

export default async function DevelopmentSopPage() {
  const { content } = await getSiteContent();
  return (
    <div className="min-h-screen">
      <Navbar brandName={content.brand.name} tagline={content.brand.tagline} />
      <main>
        <PageHero
          crumb="Development SOP"
          titleStart="Precaution &"
          titleRed="Post-Caution"
          titleEnd="Development SOP"
          subtitle="Document ID: AEV-SOP-004 · Mandatory checklists executed before, during and after every software engineering engagement."
        />
        <section className="py-16">
          <div className="mx-auto max-w-4xl space-y-6 px-6">
            {STAGES.map((st) => (
              <article key={st.phase} className="card-glass rounded-2xl p-7">
                <span className="font-mono-code text-xs font-semibold text-[#ff062b]">{st.phase}</span>
                <ul className="mt-4 space-y-2.5">
                  {st.items.map((it) => (
                    <li key={it} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-sm bg-[#ff062b]" />
                      {it}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer brand={content.brand} />
    </div>
  );
}
