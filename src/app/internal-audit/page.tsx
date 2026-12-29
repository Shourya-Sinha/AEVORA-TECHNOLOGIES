import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import PolicyBody, { PolicyBlock } from "@/components/PolicyBody";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

const BLOCKS: PolicyBlock[] = [
  {
    h: "1. Audit Programme & Scope",
    p: "AEVORA Technologies runs a structured internal audit programme to verify that quality and security processes are followed consistently. Audits assess process compliance, control effectiveness and adherence to our documented SOPs and policies. The audit programme is planned in advance, with defined scope, criteria and frequency for each review.",
  },
  {
    h: "2. Audit Frequency & Types",
    p: "The programme covers recurring audit types across the quality and security domains, ensuring continuous oversight without relying solely on annual reviews.",
    list: [
      "Quarterly security and access audit — user access, MFA, logs and offboarding",
      "Bi-annual quality audit — SRS compliance, code review, testing and sign-offs",
      "Annual disaster-recovery drill and management review",
      "Targeted audits triggered by significant changes or incidents",
    ],
  },
  {
    h: "3. Audit Methodology",
    p: "Each audit follows a defined methodology: planning and scoping, evidence collection against criteria, assessment of compliance and control effectiveness, and recording of findings. Findings are rated by severity and supported by documented evidence.",
    list: [
      "Planning and scoping of each audit",
      "Evidence collection against documented criteria",
      "Assessment of compliance and control effectiveness",
      "Severity-rated findings with supporting evidence",
    ],
  },
  {
    h: "4. Corrective Action (CAPA) Workflow",
    p: "Findings drive a corrective and preventive action (CAPA) process to eliminate root causes and prevent recurrence. Every finding is tracked from identification to verified closure.",
    list: [
      "Root-cause analysis (5-Why) performed for every finding",
      "Corrective action assigned an owner and deadline",
      "Preventive action to prevent recurrence of similar issues",
      "Findings tracked to verified closure by the auditor",
    ],
  },
  {
    h: "5. Reporting & Management Review",
    p: "Audit results are consolidated and reported to management for review. Management reviews the audit programme, findings, corrective-action status and the effectiveness of the quality and security systems, and approves improvements and resource allocation.",
    list: [
      "Consolidated audit results reported to management",
      "Review of findings and corrective-action status",
      "Assessment of system effectiveness",
      "Approval of improvements and resource allocation",
    ],
  },
  {
    h: "6. Confidentiality of Audit Records",
    p: "Complete internal audit reports, findings logs, the risk register and the Statement of Applicability are confidential internal records. They are retained in AEVORA's controlled ISO documentation repository and are available to auditors and management on request. This public page describes the audit methodology only and does not expose actual audit reports or findings.",
    list: [
      "Audit reports retained as confidential internal records",
      "Controlled repository access for auditors and management",
      "Methodology described publicly without exposing findings",
      "Sensitive evidence kept out of public documentation",
    ],
  },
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
          <div className="mx-auto max-w-5xl px-6">
            <PolicyBody blocks={BLOCKS} />
          </div>
        </section>
      </main>
      <Footer brand={content.brand} />
    </div>
  );
}
