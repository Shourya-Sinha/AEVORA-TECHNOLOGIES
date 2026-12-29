import React from "react";
import PolicyShell from "@/components/PolicyShell";
import { CheckCircle2 } from "lucide-react";

export const dynamic = "force-dynamic";

const PILLARS = [
  {
    title: "Personal Data Retention",
    desc: "Enquiry and contact data is retained only as long as needed to respond and fulfill a contracted engagement, then securely erased or anonymized.",
  },
  {
    title: "Client Project Records",
    desc: "Project documentation, communications and delivery records are retained per contractual and legal obligations, with a documented retention schedule.",
  },
  {
    title: "Source Code & Backup Retention",
    desc: "Source-code repositories and encrypted backups are retained according to project SLA and handover terms, then archived or purged when no longer required.",
  },
  {
    title: "Secure Deletion",
    desc: "When retention limits expire, data is securely deleted or anonymized using verified methods, with deletion recorded in the internal register.",
  },
  {
    title: "Legal & Contractual Requirements",
    desc: "Where tax, GST, statutory or contractual obligations require longer retention, records are kept only for the required period and then destroyed.",
  },
];

export default function DataRetentionPolicyPage() {
  return (
    <PolicyShell
      crumb="Data Retention"
      titleStart="Data"
      titleRed="Retention Policy"
      titleEnd="· AEV-DATA"
      subtitle="Document ID: AEV-DATA-009 · Defines how AEVORA retains and securely disposes of data."
      docId="AEV-DATA-009"
      title="Data Retention Policy"
    >
      <div className="card-glass rounded-2xl p-7">
        <p className="text-sm leading-relaxed text-zinc-300">
          AEVORA Technologies retains client, employee and operational data only for the period required to
          deliver services and meet legal obligations. Retention limits are reviewed annually and enforced
          through secure deletion.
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
