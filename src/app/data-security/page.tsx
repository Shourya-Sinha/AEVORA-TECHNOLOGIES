import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

const BLOCKS = [
  {
    h: "1. Commitment to Data Protection",
    p: "AEVORA Technologies is committed to protecting the confidentiality, integrity and availability of all client data processed through our software, web, mobile and cloud services. We implement organisational and technical controls to prevent unauthorised access, loss, alteration or disclosure of data. This public policy describes our security commitments and principles; detailed technical architecture, network diagrams and recovery configurations are maintained as confidential internal controls.",
  },
  {
    h: "2. Encryption Commitments",
    p: "Personal and confidential data is protected with industry-standard encryption both in transit and at rest. Data in transit is transmitted over encrypted channels, and data at rest across databases, file storage and backups is encrypted using established standards. Encryption keys and access to encrypted data are managed and rotated in accordance with security best practices.",
    list: [
      "Encryption of all data in transit",
      "Encryption of data at rest across storage and backups",
      "Secure key management and rotation practices",
      "Restricted access to decryption capabilities",
    ],
  },
  {
    h: "3. Access Control Principles",
    p: "Access to data and systems is governed by the least-privilege principle. Individuals are granted only the minimum access necessary to perform their duties, access is reviewed periodically, and credentials are revoked promptly when no longer required. Multi-factor authentication (MFA) and role-based access control (RBAC) are enforced across internal and privileged systems.",
    list: [
      "Least-privilege access provisioning",
      "Multi-factor authentication for privileged access",
      "Role-based access control across systems",
      "Periodic access reviews and prompt revocation",
    ],
  },
  {
    h: "4. Data Classification Principle",
    p: "Data is classified by sensitivity into Public, Internal, Confidential and Restricted tiers. Each tier carries defined handling, storage, access and sharing requirements. The highest-sensitivity tiers — including credentials, API keys and personal data — receive the strictest controls and are never stored or transmitted in plain text.",
    list: [
      "Defined data classification tiers",
      "Handling rules per sensitivity tier",
      "Strictest controls for Restricted and Confidential data",
      "No plain-text storage of sensitive data",
    ],
  },
  {
    h: "5. Backup & Recovery Commitment",
    p: "Automated, encrypted backups are maintained with defined recovery objectives agreed per project contract. Recovery procedures are validated through periodic testing to confirm that backups are restorable and that recovery can be achieved within agreed timelines. Backup integrity and retention are monitored and documented.",
    list: [
      "Automated encrypted backups with defined schedules",
      "Agreed recovery objectives per contract",
      "Periodic recovery testing and validation",
      "Monitored backup integrity and retention",
    ],
  },
  {
    h: "6. Cloud & Infrastructure Hardening",
    p: "Cloud workloads follow security best practices including network segmentation, strict access controls, principle of least privilege on cloud services, and automated vulnerability scanning. Infrastructure configurations are reviewed for exposure, and default-open configurations are remediated. Specific configurations are confidential and not disclosed on this public page.",
    list: [
      "Network segmentation and access control",
      "Automated vulnerability scanning of workloads",
      "Remediation of default-open configurations",
      "Confidential internal hardening details",
    ],
  },
  {
    h: "7. Incident Response Commitment",
    p: "Security incidents are triaged and contained promptly, documented with root-cause analysis, and communicated transparently to affected clients within agreed timelines. Incident response procedures define roles, escalation paths and communication responsibilities to ensure a coordinated and effective response.",
    list: [
      "Defined incident response roles and escalation",
      "Prompt triage and containment of incidents",
      "Documented root-cause analysis for every incident",
      "Transparent client communication within SLA",
    ],
  },
  {
    h: "8. Verification & Continuous Review",
    p: "Security claims on this page reflect our committed standards and are subject to verification of our actual deployed systems. We review our security controls through internal audits, monitoring and management review, and update this policy as our practices and standards evolve.",
  },
];

export default async function DataSecurityPage() {
  const { content } = await getSiteContent();
  return (
    <div className="min-h-screen">
      <Navbar brandName={content.brand.name} tagline={content.brand.tagline} />
      <main>
        <PageHero
          crumb="Data Security"
          titleStart="Data Security"
          titleRed="Policy"
          titleEnd="Commitments & Principles"
          subtitle="Document ID: AEV-SEC-002 · This page outlines AEVORA's security commitments and principles. It does not disclose server architecture, firewall rules or recovery configurations."
        />
        <section className="py-16">
          <div className="mx-auto max-w-5xl space-y-5 px-6">
            <div className="card-glass rounded-2xl p-7">
              <p className="text-sm leading-relaxed text-zinc-300">
                AEVORA Technologies is committed to protecting the confidentiality, integrity and availability of
                client data. This public policy summarizes our security principles and commitments aligned with
                <strong className="text-[#ff4764]"> ISO/IEC 27001:2022 (incl. Amendment 1:2024)</strong>,
                which is <strong className="text-white">currently in implementation</strong>. Detailed technical
                architecture, network diagrams and recovery configurations are maintained as confidential
                internal controls and are not disclosed on this public page.
              </p>
            </div>

            {BLOCKS.map((item) => (
              <article key={item.h} className="card-glass rounded-2xl p-6">
                <h2 className="font-heading mb-2.5 flex items-center gap-2.5 text-lg font-bold text-white">
                  <span className="font-mono-code text-xs font-extrabold text-[#ff062b]">
                    {String(BLOCKS.indexOf(item) + 1).padStart(2, "0")}
                  </span>
                  {item.h}
                </h2>
                <p className="text-sm leading-relaxed text-zinc-400">{item.p}</p>
                {item.list && (
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {item.list.map((l) => (
                      <li key={l} className="flex items-start gap-2 text-sm text-zinc-300">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-sm bg-[#ff062b]" />
                        <span className="leading-relaxed">{l}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}

            <div className="card-glass rounded-2xl p-7">
              <p className="text-sm leading-relaxed text-zinc-400">
                <strong className="text-white">Note:</strong> Specific control implementations, server
                architecture, firewall rules, internal network diagrams and detailed recovery configurations are
                confidential internal controls, kept in AEVORA's controlled documentation repository for auditor
                review. Claims on this page reflect our committed standards and are subject to verification of our
                actual deployed systems.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer brand={content.brand} />
    </div>
  );
}
