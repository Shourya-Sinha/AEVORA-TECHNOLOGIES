import React from "react";
import PolicyShell from "@/components/PolicyShell";
import PolicyBody, { PolicyBlock } from "@/components/PolicyBody";

export const dynamic = "force-dynamic";

const BLOCKS: PolicyBlock[] = [
  {
    h: "1. Purpose & Principle",
    p: "AEVORA Technologies retains personal, client, operational and project data only for the period necessary to deliver services, meet legal and contractual obligations, and exercise or defend legal claims. We follow a data-minimisation and retention-limitation principle: data is not kept indefinitely, and once its retention period expires, it is securely disposed of or anonymised.",
  },
  {
    h: "2. Personal Data Retention",
    p: "Personal data collected through enquiries, contact forms and communications is retained only as long as needed to respond to the enquiry and, where an engagement proceeds, to deliver and administer the contracted service. Where no engagement results, enquiry records are retained for a defined period and then securely erased or anonymised.",
    list: [
      "Enquiry and contact records retained for a defined period",
      "Retention ends once the purpose is fulfilled",
      "Expired records securely erased or anonymised",
      "No indefinite retention of personal data",
    ],
  },
  {
    h: "3. Client Project Records",
    p: "Project documentation, communications, delivery records and sign-offs are retained according to contractual service-level agreements and statutory record-keeping obligations. Project records support auditability, support and dispute resolution, and are archived under controlled access once an engagement concludes.",
    list: [
      "Project records retained per contractual SLA",
      "Statutory record-keeping obligations met",
      "Controlled archiving after engagement conclusion",
      "Access restricted to authorised personnel",
    ],
  },
  {
    h: "4. Source Code & Backup Retention",
    p: "Source-code repositories and encrypted backups are retained according to project delivery terms and handover agreements. Where source-code ownership transfers to the client, retention follows the contractual handover terms. Backups are retained to meet recovery objectives and are purged or archived once they are no longer required.",
    list: [
      "Source-code retention per delivery and handover terms",
      "Backups retained to meet recovery objectives",
      "Purging or archiving when no longer required",
      "Client-owned code transferred per contract terms",
    ],
  },
  {
    h: "5. Secure Deletion",
    p: "When retention limits expire, data is securely deleted or anonymised using verified methods appropriate to the data type and storage medium. For electronic records, deletion ensures data cannot be readily reconstructed. Deletion events are recorded in an internal disposal register, documenting what was deleted and when.",
    list: [
      "Verified secure deletion methods per data type",
      "Deletion ensures data cannot be readily reconstructed",
      "Deletion events recorded in a disposal register",
      "Anonymisation where deletion is not feasible",
    ],
  },
  {
    h: "6. Legal & Contractual Retention Requirements",
    p: "Where tax, GST, accounting, labour or other statutory obligations require data to be retained beyond normal project timelines, records are kept for the required period and then destroyed. Contractual retention clauses agreed with clients are honoured, and clients may request earlier deletion subject to lawful limitations.",
    list: [
      "Statutory retention for tax, GST and accounting",
      "Contractual retention clauses honoured",
      "Client-requested deletion subject to legal limits",
      "Records destroyed after required retention ends",
    ],
  },
  {
    h: "7. Review & Exceptions",
    p: "Retention periods are reviewed annually during our management review and updated as laws, contracts and business practices change. Exceptions to standard retention periods require documented justification and approval by the data protection function, ensuring retention decisions remain controlled and auditable.",
    list: [
      "Annual review of retention periods",
      "Updates for changing laws and contracts",
      "Documented approval for retention exceptions",
      "Auditable retention decision records",
    ],
  },
];

export default function DataRetentionPolicyPage() {
  return (
    <PolicyShell
      crumb="Data Retention"
      titleStart="Data"
      titleRed="Retention Policy"
      titleEnd="· AEV-DATA"
      subtitle="Document ID: AEV-DATA-009 · Defines how AEVORA retains, reviews and securely disposes of data."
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
      <div className="mt-6">
        <PolicyBody blocks={BLOCKS} />
      </div>
    </PolicyShell>
  );
}
