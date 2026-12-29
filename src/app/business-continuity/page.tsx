import React from "react";
import PolicyShell from "@/components/PolicyShell";
import { CheckCircle2 } from "lucide-react";

export const dynamic = "force-dynamic";

const PILLARS = [
  {
    title: "Business Disruption Management",
    desc: "We maintain documented plans to manage disruptions to our development and delivery operations, so that client commitments continue without prolonged interruption.",
  },
  {
    title: "Backup & Recovery Responsibilities",
    desc: "Each project defines backup frequency, storage locations and the responsible engineer. Automated encrypted backups are monitored, and restore tests are scheduled.",
  },
  {
    title: "Recovery Objectives (RTO & RPO)",
    desc: "Standard recovery objectives are agreed per contract and communicated to clients: Recovery Point Objective (RPO) targets minimal data loss, and Recovery Time Objective (RTO) targets rapid service restoration.",
  },
  {
    title: "Disaster Recovery Testing",
    desc: "Recovery procedures are tested through regular drills. Failed drills produce corrective actions that close gaps before a real incident occurs.",
  },
  {
    title: "Continuity for Patna & Mumbai",
    desc: "Delivery continuity is planned across our Patna and Mumbai locations, allowing workloads and support to continue if one location is unavailable.",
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
