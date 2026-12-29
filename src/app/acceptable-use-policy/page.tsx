import React from "react";
import PolicyShell from "@/components/PolicyShell";
import PolicyBody, { PolicyBlock } from "@/components/PolicyBody";

export const dynamic = "force-dynamic";

const BLOCKS: PolicyBlock[] = [
  {
    h: "1. Purpose & Acceptance",
    p: "AEVORA Technologies provides company devices, accounts, network and internet access to support client delivery. This Acceptable Use Policy defines the rules for using these resources safely and lawfully. All employees, contractors and permitted users must read, acknowledge and comply with this policy as a condition of access.",
  },
  {
    h: "2. Company Laptops & Devices",
    p: "Company-issued devices are intended for authorised business work. Devices must be protected with device encryption, screen locks, approved security software and operating-system updates. Users must not bypass security controls, install unauthorised software or store sensitive client data outside approved systems.",
    list: [
      "Device encryption and screen locks enforced",
      "Approved security software on all devices",
      "Operating-system updates applied promptly",
      "No bypassing security controls or unauthorised storage",
    ],
  },
  {
    h: "3. Email & Internet Usage",
    p: "Email and internet access are provided for legitimate business purposes. Users must not use company systems to access, store, transmit or distribute unlawful, harmful, harassing, discriminatory or confidential-leaking content. Access to certain categories of websites may be restricted to protect security and productivity.",
    list: [
      "Email and internet for legitimate business use",
      "No unlawful or harmful content via company systems",
      "Restricted access to certain website categories",
      "Protection of confidential information in transit",
    ],
  },
  {
    h: "4. Software Installation",
    p: "Only approved, properly licensed software may be installed on company devices. Unauthorised software introduces licensing, security and compatibility risks and is prohibited. Requests for additional software must be reviewed and approved through the IT function.",
    list: [
      "Approved and licensed software only",
      "Unauthorised software prohibited",
      "Software requests reviewed and approved",
      "Licensing and security risks controlled",
    ],
  },
  {
    h: "5. Password & Account Protection",
    p: "Strong, unique passwords and multi-factor authentication (MFA) are mandatory. Credentials must never be shared with anyone, reused across systems, stored in plain text or written down insecurely. Accounts are personal, and users are responsible for all activity performed under their accounts.",
    list: [
      "Strong, unique passwords required",
      "Mandatory multi-factor authentication",
      "No sharing or plain-text storage of credentials",
      "Personal account responsibility for activity",
    ],
  },
  {
    h: "6. Remote Access",
    p: "Remote access to company systems is permitted only through approved secure channels, such as authenticated virtual private connectivity, and never over unsecured or public networks without protection. All remote access is logged and monitored for security.",
    list: [
      "Approved secure remote-access channels only",
      "No unprotected access over public networks",
      "Remote access logging and monitoring",
      "Authentication required for all remote sessions",
    ],
  },
  {
    h: "7. Enforcement & Consequences",
    p: "Non-compliance with this policy may result in removal of access, disciplinary action and, where applicable, legal or contractual consequences. AEVORA Technologies monitors system usage to enforce this policy and to protect the security and integrity of company and client resources.",
    list: [
      "Non-compliance may lead to access removal",
      "Disciplinary action for policy breaches",
      "Potential legal or contractual consequences",
      "Usage monitored to enforce compliance",
    ],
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
      <div className="mt-6">
        <PolicyBody blocks={BLOCKS} />
      </div>
    </PolicyShell>
  );
}
