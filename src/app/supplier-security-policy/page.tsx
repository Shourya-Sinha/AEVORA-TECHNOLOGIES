import React from "react";
import PolicyShell from "@/components/PolicyShell";
import { CheckCircle2 } from "lucide-react";

export const dynamic = "force-dynamic";

const PILLARS = [
  {
    title: "Cloud Hosting Providers",
    desc: "Cloud hosting providers are evaluated for security, data-residency and service reliability before selection, and their access is configured using strict least-privilege principles.",
  },
  {
    title: "Third-Party APIs",
    desc: "Third-party APIs used in client projects are reviewed for data-handling practices, credential security and documented terms before integration.",
  },
  {
    title: "Software Dependencies",
    desc: "Open-source and third-party libraries are vetted for licensing and known vulnerabilities, with automated dependency scanning in our delivery pipeline.",
  },
  {
    title: "Vendor Risk Assessments",
    desc: "Material vendors undergo a documented risk assessment covering data access, security controls and service continuity before onboarding and periodically thereafter.",
  },
  {
    title: "Confidentiality Agreements",
    desc: "Suppliers handling client data or confidential information are required to sign confidentiality and data-protection undertakings before access is granted.",
  },
];

export default function SupplierSecurityPolicyPage() {
  return (
    <PolicyShell
      crumb="Supplier Security"
      titleStart="Supplier"
      titleRed="Security Policy"
      titleEnd="· Third-Party"
      subtitle="Document ID: AEV-SUP-011 · Defines how AEVORA manages third-party and supplier security risk."
      docId="AEV-SUP-011"
      title="Supplier Security Policy"
    >
      <div className="card-glass rounded-2xl p-7">
        <p className="text-sm leading-relaxed text-zinc-300">
          AEVORA Technologies relies on third-party cloud, API and software suppliers. This policy defines how
          we select, monitor and secure these suppliers to protect client data and delivery integrity.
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
