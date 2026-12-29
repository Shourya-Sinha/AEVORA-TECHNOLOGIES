import React from "react";
import PolicyShell from "@/components/PolicyShell";
import { CheckCircle2 } from "lucide-react";

export const dynamic = "force-dynamic";

const PILLARS = [
  {
    title: "Confidentiality, Integrity & Availability",
    desc: "We design, build and operate systems so that client information is kept confidential, processed with integrity, and remains available under agreed service levels.",
  },
  {
    title: "Access Control & Authentication",
    desc: "Access is granted on a least-privilege basis using role-based access control (RBAC) and mandatory multi-factor authentication (MFA) across cloud consoles, repositories and production systems.",
  },
  {
    title: "Client Information Protection",
    desc: "Personal data and confidential project records are protected with encryption in transit and at rest, strict access logs, and secure deletion once retention limits are reached.",
  },
  {
    title: "Security Incident Reporting",
    desc: "Security incidents are reported internally immediately, contained swiftly, documented in a root-cause record, and communicated transparently to affected clients in line with our incident SLA.",
  },
  {
    title: "Employee Security Responsibilities",
    desc: "Every engineer and staff member is bound by confidentiality undertakings, completes security training, and follows mandatory secure-development practices and device-handling rules.",
  },
];

export default function InformationSecurityPolicyPage() {
  return (
    <PolicyShell
      crumb="Information Security"
      titleStart="Information"
      titleRed="Security Policy"
      titleEnd="· ISMS (ISO 27001)"
      subtitle="Document ID: AEV-ISMS-007 · ISO/IEC 27001:2022 (incl. Amendment 1:2024) implementation in progress. Defines AEVORA's ISMS commitments."
      docId="AEV-ISMS-007"
      title="Information Security Policy"
    >
      <div className="card-glass rounded-2xl p-7">
        <p className="text-sm leading-relaxed text-zinc-300">
          AEVORA Technologies maintains an Information Security Management System to protect client data and
          system integrity. This policy aligns with <strong className="text-[#ff4764]">ISO/IEC 27001:2022,
          including Amendment 1:2024</strong>, which is <strong className="text-white">currently in
          implementation</strong> and not yet certified.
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
