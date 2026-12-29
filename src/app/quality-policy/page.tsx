import React from "react";
import PolicyShell from "@/components/PolicyShell";
import PolicyBody, { PolicyBlock } from "@/components/PolicyBody";

export const dynamic = "force-dynamic";

const BLOCKS: PolicyBlock[] = [
  {
    h: "1. Commitment to Quality",
    p: "AEVORA Technologies is committed to delivering software, web, mobile, cloud and AI products that consistently meet or exceed agreed requirements and accepted industry standards. Quality is not a phase at the end of a project — it is embedded at every stage of design, development, testing, deployment and support. We measure quality through verifiable evidence, measurable acceptance criteria and transparent client sign-off rather than subjective impressions.",
  },
  {
    h: "2. Customer Satisfaction",
    p: "Our primary quality objective is the satisfaction and long-term trust of our clients. We track satisfaction through structured post-launch reviews, UAT (User Acceptance Testing) sign-offs, hypercare feedback and quarterly relationship reviews. Client feedback, change requests and complaint records are formally logged and reviewed to drive continuous improvement.",
    list: [
      "Documented UAT sign-off before each major release",
      "30-day post-launch hypercare with feedback capture",
      "Quarterly client satisfaction reviews and action logs",
      "Complaint register with tracked resolution and closure",
    ],
  },
  {
    h: "3. Requirements Management",
    p: "All engagements begin with a written Statement of Work (SRS) that defines objectives, scope, deliverables, acceptance criteria, milestones and dependencies. Requirements are baselined before engineering begins. Any change to scope, timelines or acceptance criteria is managed through a formal change-control process, documented, estimated and agreed in writing with the client before work proceeds.",
    list: [
      "Written SRS with baselined acceptance criteria",
      "Formal change-control for scope and timeline changes",
      "Traceable requirement-to-deliverable mapping",
      "Client-approved milestone gates at each delivery phase",
    ],
  },
  {
    h: "4. Testing & Release Quality",
    p: "No software reaches production without passing a defined quality gate. Every release must satisfy automated functional, API and regression tests, manual exploratory testing where applicable, and a documented go-live checklist. Each release carries a verified rollback plan so that production can be reverted safely if a defect is discovered post-deployment.",
    list: [
      "Automated functional, API and regression test suites",
      "Manual exploratory and cross-browser / cross-device testing",
      "Documented go-live and rollback checklists",
      "Production deployment with verified rollback capability",
    ],
  },
  {
    h: "5. Process & Code Quality",
    p: "We follow a structured delivery process based on agile sprints with clearly defined start, mid-cycle and end-of-sprint reviews. Code quality is enforced through peer review, static type-checking, linting, dependency scanning and security checks before code is merged. Technical debt and quality issues are identified, prioritised and addressed continuously rather than deferred indefinitely.",
    list: [
      "Mandatory peer code review on every change",
      "Static type-checking and linting in CI",
      "Dependency and vulnerability scanning",
      "Backlog grooming to address technical debt proactively",
    ],
  },
  {
    h: "6. Continuous Improvement",
    p: "Lessons learned from every project, retrospective and internal audit finding are fed into our process documentation and SOPs. We review our quality objectives, processes and performance indicators during the annual management review and update our practices to reflect new technologies, methodologies and client feedback. Quality is a continuously evolving discipline, not a fixed checklist.",
    list: [
      "Sprint retrospectives with documented action items",
      "Annual management review of quality objectives",
      "SOP updates driven by audit findings and lessons",
      "Regular review of quality performance indicators",
    ],
  },
  {
    h: "7. Documentation & Evidence",
    p: "Quality is only verifiable when it is documented. We maintain controlled documentation of requirements, designs, test evidence, release records and client sign-offs for every project. This evidence supports auditability, facilitates handovers and provides a reliable record of what was delivered and how it was validated.",
    list: [
      "Controlled requirements, design and test documentation",
      "Evidence-based release records for every deployment",
      "Client sign-off records for each delivery milestone",
      "Handover documentation including runbooks and code archives",
    ],
  },
];

export default function QualityPolicyPage() {
  return (
    <PolicyShell
      crumb="Quality Policy"
      titleStart="Quality"
      titleRed="Policy"
      titleEnd="· QMS (ISO 9001)"
      subtitle="Document ID: AEV-QMS-006 · ISO 9001:2026 implementation in progress. Defines AEVORA Technologies' software quality commitments and governance."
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
      <div className="mt-6">
        <PolicyBody blocks={BLOCKS} />
      </div>
    </PolicyShell>
  );
}
