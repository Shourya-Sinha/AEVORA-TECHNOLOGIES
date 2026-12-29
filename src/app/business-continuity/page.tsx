import React from "react";
import PolicyShell from "@/components/PolicyShell";
import PolicyBody, { PolicyBlock } from "@/components/PolicyBody";

export const dynamic = "force-dynamic";

const BLOCKS: PolicyBlock[] = [
  {
    h: "1. Purpose & Commitment",
    p: "AEVORA Technologies maintains a Business Continuity Plan (BCP) to protect client delivery against disruption. Our commitment is to manage disruptions proactively, so that client commitments continue without prolonged interruption and recovery is achieved within agreed objectives.",
  },
  {
    h: "2. Business Disruption Management",
    p: "We maintain documented plans to manage disruptions to our development, delivery and support operations, whether caused by technical failure, infrastructure outage, environmental events or other incidents. Activation of the BCP follows a defined escalation and decision process to ensure a coordinated response.",
    list: [
      "Documented plans for development and delivery disruption",
      "Defined escalation and activation process",
      "Coordinated response under BCP activation",
      "Regular review and awareness of BCP procedures",
    ],
  },
  {
    h: "3. Backup & Recovery Responsibilities",
    p: "Each project defines backup frequency, storage locations and the responsible engineer. Automated encrypted backups are monitored, and restore tests are scheduled to confirm recoverability. Responsibilities for initiating and executing recovery are clearly assigned.",
    list: [
      "Project-defined backup frequency and storage",
      "Automated encrypted backups with monitoring",
      "Scheduled restore tests to confirm recoverability",
      "Assigned recovery responsibilities per project",
    ],
  },
  {
    h: "4. Recovery Objectives (RTO & RPO)",
    p: "Standard recovery objectives are agreed per contract and communicated to clients: the Recovery Point Objective (RPO) targets minimal data loss, and the Recovery Time Objective (RTO) targets rapid service restoration. These objectives are documented, monitored and reviewed against actual recovery performance.",
    list: [
      "RPO targets minimise acceptable data loss",
      "RTO targets rapid service restoration",
      "Objectives agreed and documented per contract",
      "Recovery performance reviewed against objectives",
    ],
  },
  {
    h: "5. Disaster Recovery Testing",
    p: "Recovery procedures are tested through regular drills to confirm that backups are restorable and that recovery can be achieved within agreed objectives. Drills identify gaps in procedures, which generate corrective actions that are tracked to closure before a real incident occurs.",
    list: [
      "Regular disaster recovery drills",
      "Verification of backup restorability",
      "Gap identification through drill testing",
      "Corrective actions tracked to closure",
    ],
  },
  {
    h: "6. Continuity for Patna & Mumbai",
    p: "Delivery continuity is planned across our Patna and Mumbai locations, allowing workloads, support and engineering to continue if one location becomes unavailable. Cross-location knowledge, documentation and access arrangements support continuity of operations.",
    list: [
      "Cross-location delivery continuity planning",
      "Support and engineering continuity across sites",
      "Documentation enabling location handover",
      "Cross-location access arrangements for continuity",
    ],
  },
  {
    h: "7. Review & Improvement",
    p: "The BCP is reviewed periodically and after any significant incident or organisational change. Lessons from actual incidents and drills are incorporated to ensure the plan remains current, effective and aligned with client expectations.",
    list: [
      "Periodic BCP review and updates",
      "Review after significant incidents",
      "Lessons incorporated into plan updates",
      "Alignment with client expectations maintained",
    ],
  },
];

export default function BusinessContinuityPage() {
  return (
    <PolicyShell
      crumb="Business Continuity"
      titleStart="Business"
      titleRed="Continuity Policy"
      titleEnd="· BCP"
      subtitle="Document ID: AEV-BCP-008 · Defines how AEVORA maintains delivery continuity and recovers from disruptions."
      docId="AEV-BCP-008"
      title="Business Continuity Policy"
    >
      <div className="card-glass rounded-2xl p-7">
        <p className="text-sm leading-relaxed text-zinc-300">
          AEVORA Technologies maintains a Business Continuity Plan (BCP) to protect client delivery against
          disruption. Recovery objectives are agreed per project in writing and validated through periodic
          recovery testing.
        </p>
      </div>
      <div className="mt-6">
        <PolicyBody blocks={BLOCKS} />
      </div>
    </PolicyShell>
  );
}
