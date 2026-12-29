import React from "react";
import PolicyShell from "@/components/PolicyShell";
import { CheckCircle2 } from "lucide-react";

export const dynamic = "force-dynamic";

const PILLARS = [
  {
    title: "Company Laptops & Devices",
    desc: "Company-issued devices are used for authorized business work and must be protected with device encryption, screen locks and approved security software.",
  },
  {
    title: "Email & Internet Usage",
    desc: "Email and internet access are provided for legitimate business purposes. Users must not use company systems to distribute unlawful, harmful or confidential-leaking content.",
  },
  {
    title: "Software Installation",
    desc: "Only approved, licensed software may be installed on company devices. Unauthorized software introduces licensing and security risk and is prohibited.",
  },
  {
    title: "Password & Account Protection",
    desc: "Strong, unique passwords and multi-factor authentication (MFA) are mandatory. Credentials must never be shared, reused across systems, or stored in plain text.",
  },
  {
    title: "Remote Access",
    desc: "Remote access to company systems is permitted only through approved secure channels, never over unsecured networks, with logging enabled.",
  },
];

export default function AcceptableUsePolicyPage() {
  return (
    <PolicyShell
      crumb="Acceptable Use"
      titleStart="Acceptable"
      titleRed="Use Policy"
      titleEnd="· IT Use"
      subtitle="Document ID: AEV-IT-010 · Defines the acceptable use of AEVORA's devices, accounts and systems."
      docId="AEV-IT-010"
      title="Acceptable Use Policy"
    >
      <div className="card-glass rounded-2xl p-7">
        <p className="text-sm leading-relaxed text-zinc-300">
          AEVORA Technologies provides company devices, accounts and network access to support client
          delivery. This policy defines how these resources may be used safely and lawfully.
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
