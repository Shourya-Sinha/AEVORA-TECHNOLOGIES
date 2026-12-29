import React from "react";
import PolicyShell from "@/components/PolicyShell";
import PolicyBody, { PolicyBlock } from "@/components/PolicyBody";

export const dynamic = "force-dynamic";

const BLOCKS: PolicyBlock[] = [
  {
    h: "1. Purpose & Scope",
    p: "AEVORA Technologies relies on third-party cloud, API, software and service suppliers to deliver client engagements. This Supplier Security Policy defines how we select, onboard, monitor and secure these suppliers to protect client data and delivery integrity. It applies to all suppliers that access company systems, handle client data or provide services critical to delivery.",
  },
  {
    h: "2. Cloud Hosting Providers",
    p: "Cloud hosting providers are evaluated for security, data-residency options, reliability, compliance and support before selection. Access to cloud environments is configured using strict least-privilege principles, and provider configurations are reviewed for secure defaults. Providers must support the security controls required by our engagements.",
    list: [
      "Pre-selection evaluation of security and reliability",
      "Data-residency and compliance considerations",
      "Least-privilege access to cloud environments",
      "Secure-default configuration reviews",
    ],
  },
  {
    h: "3. Third-Party APIs",
    p: "Third-party APIs used in client projects are reviewed for data-handling practices, credential security, documentation quality and terms of service before integration. API keys and credentials are managed securely, never committed to source code, and rotated in accordance with security practices.",
    list: [
      "Pre-integration review of API practices",
      "Secure credential management for APIs",
      "No credentials committed to source code",
      "Credential rotation per security practice",
    ],
  },
  {
    h: "4. Software Dependencies",
    p: "Open-source and third-party libraries are vetted for licensing compatibility and known security vulnerabilities before use. Automated dependency scanning runs in our delivery pipeline to identify and remediate vulnerabilities, and dependencies are kept updated to supported, patched versions.",
    list: [
      "Licensing and vulnerability vetting of dependencies",
      "Automated dependency scanning in CI",
      "Prompt remediation of identified vulnerabilities",
      "Dependencies kept on supported, patched versions",
    ],
  },
  {
    h: "5. Vendor Risk Assessments",
    p: "Material vendors undergo a documented risk assessment covering data access, security controls, service continuity and compliance before onboarding. Vendors are periodically re-assessed to ensure controls remain effective and risks are managed over the course of the relationship.",
    list: [
      "Documented vendor risk assessment before onboarding",
      "Coverage of data access and security controls",
      "Periodic re-assessment of material vendors",
      "Ongoing risk management throughout the relationship",
    ],
  },
  {
    h: "6. Confidentiality Agreements",
    p: "Suppliers that handle client data or confidential information are required to sign confidentiality and data-protection undertakings before access is granted. These agreements define how confidential data may be used, stored, transmitted and disposed of, and hold suppliers accountable to our standards.",
    list: [
      "Confidentiality undertakings before data access",
      "Defined data-handling and disposal obligations",
      "Supplier accountability to our security standards",
      "Data-protection requirements in supplier agreements",
    ],
  },
  {
    h: "7. Ongoing Monitoring & Review",
    p: "Supplier relationships are monitored for service quality, security posture and compliance. Issues identified through monitoring or incidents are escalated and addressed with the supplier, and supplier performance is reviewed as part of our ongoing risk-management and management-review cycle.",
    list: [
      "Ongoing monitoring of supplier service and security",
      "Escalation and remediation of supplier issues",
      "Performance review in the management cycle",
      "Continuous supplier risk management",
    ],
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
      <div className="mt-6">
        <PolicyBody blocks={BLOCKS} />
      </div>
    </PolicyShell>
  );
}
