import React from "react";
import PolicyShell from "@/components/PolicyShell";
import { CheckCircle2 } from "lucide-react";

export const dynamic = "force-dynamic";

const PILLARS = [
  {
    title: "Software Quality Commitments",
    desc: "Every AEVORA deliverable is engineered against measurable acceptance criteria. Code is reviewed, type-checked, tested and staged before reaching production, and no release is marked complete without verified evidence.",
  },
  {
    title: "Customer Satisfaction",
    desc: "We track post-launch satisfaction through UAT sign-offs, hypercare feedback and retrospective reviews. Client requirements and change requests are managed transparently in every sprint.",
  },
  {
    title: "Requirements Management",
    desc: "Written statements of work (SRS) define scope, deliverables and acceptance criteria before engineering begins. Scope changes are documented, estimated and agreed in writing.",
  },
  {
    title: "Testing & Release Quality",
    desc: "Automated functional, API and regression tests must pass before release. Each release carries a verified rollback plan and a documented go-live checklist.",
  },
  {
    title: "Continuous Improvement",
    desc: "Lessons learned from every project and audit finding are fed into SOP updates and reviewed during our annual quality-cycle management review.",
  },
];

export default function QualityPolicyPage() {
  return (
    <PolicyShell
      crumb="Quality Policy"
      titleStart="Quality"
      titleRed="Policy"
      titleEnd="· QMS (ISO 9001)"
      subtitle="Document ID: AEV-QMS-006 · ISO 9001:2026 implementation in progress. Defines AEVORA Technologies' software quality commitments."
      docId="AEV-QMS-006"
      title="Quality Policy"
    >
      <div className="card-glass rounded-2xl p-7">
        <p className="text-sm leading-relaxed text-zinc-300">
          AEVORA Technologies, a subdivision of Ananta Infratech Solutions, is committed to delivering
          software, web, mobile, cloud and AI products of consistently high quality. This policy outlines our
          quality management commitments in alignment with <strong className="text-[#ff4764]">ISO 9001:2026</strong>,
          which is <strong className="text-white">currently in implementation</strong> and not yet certified.
        </p>
      </div>

      <div className="mt-6 space-y-5">
        {PILLARS.map((p) => (
          <article key={p.title} className="card-glass rounded-2xl p-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#ff062b]" />
              <div>
                <h2 className="font-heading text-lg font-bold text-white">{p.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{p.desc}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </PolicyShell>
  );
}
