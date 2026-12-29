import React from "react";
import PolicyShell from "@/components/PolicyShell";
import PolicyBody, { PolicyBlock } from "@/components/PolicyBody";

export const dynamic = "force-dynamic";

const BLOCKS: PolicyBlock[] = [
  {
    h: "1. Confidentiality, Integrity & Availability",
    p: "AEVORA Technologies operates an Information Security Management System built on the three core pillars of confidentiality, integrity and availability. We design, build and operate systems so that client information remains confidential, is processed accurately and without unauthorised alteration, and remains available under agreed service levels. These principles guide every technical, process and organisational control we implement.",
  },
  {
    h: "2. Access Control & Authentication",
    p: "Access to company systems, client data and production environments is governed by a least-privilege principle. Access is granted only to the minimum extent necessary for an individual's role, is reviewed regularly, and is revoked promptly when no longer needed or when personnel change roles or leave. Multi-factor authentication (MFA) is mandatory for all internal access to cloud consoles, source-code repositories and production databases.",
    list: [
      "Role-based access control (RBAC) across all systems",
      "Mandatory MFA for internal and privileged access",
      "Regular access reviews and prompt revocation",
      "Least-privilege provisioning for every account",
    ],
  },
  {
    h: "3. Client Information Protection",
    p: "Personal and confidential client data is protected through encryption in transit and at rest, strict access logging, data classification and secure handling procedures. Client credentials, API keys and sensitive project data are treated with the highest level of protection. We prohibit the storage of sensitive data in plain text and require that any transfer of confidential data be encrypted and authorised.",
    list: [
      "Encryption of data in transit and at rest",
      "Access logging and audit trails for sensitive data",
      "Data classification with strict handling rules",
      "Prohibition of plain-text storage of credentials",
    ],
  },
  {
    h: "4. Security Incident Reporting",
    p: "Any suspected or confirmed security incident must be reported immediately internally. Incidents are triaged according to severity, contained swiftly to prevent further impact, and documented with a root-cause analysis. Affected clients are notified transparently within agreed timelines, and corrective actions are tracked to closure. We treat incident reporting as a shared responsibility of every employee and contractor.",
    list: [
      "Immediate internal reporting of suspected incidents",
      "Severity-based triage and swift containment",
      "Documented root-cause analysis for every incident",
      "Transparent client notification and CAPA tracking",
    ],
  },
  {
    h: "5. Employee & Contractor Security Responsibilities",
    p: "Every employee, contractor and third-party worker is bound by confidentiality undertakings and must comply with our security policies, secure-development practices and device-handling rules. All personnel complete security awareness training and acknowledge their responsibilities. Security responsibilities are part of every role and are enforced through onboarding, periodic training and ongoing management review.",
    list: [
      "Signed confidentiality undertakings for all personnel",
      "Mandatory security awareness and training",
      "Acknowledgement of security responsibilities by role",
      "Enforced device and handling policies",
    ],
  },
  {
    h: "6. Risk Management & Review",
    p: "Information security risks are identified, assessed and managed through a structured risk-management process. Risk assessments are performed periodically and whenever the environment, services or organisational context changes materially. Risks are treated according to agreed priorities, with residual risks accepted and documented where controls are proportionate.",
    list: [
      "Periodic information security risk assessments",
      "Documented risk treatment and residual risk acceptance",
      "Risk review on material environment or service changes",
      "Integrated risk register reviewed by management",
    ],
  },
  {
    h: "7. Compliance & Continuous Improvement",
    p: "We align our Information Security Management System with ISO/IEC 27001:2022, including Amendment 1:2024, which is currently in implementation and not yet certified. Security controls are reviewed through internal audits, management reviews and lessons learned, ensuring the system remains effective, relevant and continuously improving rather than static.",
    list: [
      "ISO/IEC 27001:2022 alignment (implementation in progress)",
      "Internal security audits and management reviews",
      "Continuous control effectiveness monitoring",
      "Policy updates driven by audit and incident findings",
    ],
  },
];

export default function InformationSecurityPolicyPage() {
  return (
    <PolicyShell
      crumb="Information Security"
      titleStart="Information"
      titleRed="Security Policy"
      titleEnd="· ISMS (ISO 27001)"
      subtitle="Document ID: AEV-ISMS-007 · ISO/IEC 27001:2022 (incl. Amendment 1:2024) implementation in progress. Defines AEVORA's ISMS commitments and controls."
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
      <div className="mt-6">
        <PolicyBody blocks={BLOCKS} />
      </div>
    </PolicyShell>
  );
}
