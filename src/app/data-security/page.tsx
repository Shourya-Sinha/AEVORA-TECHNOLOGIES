import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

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

            <div className="grid gap-5 md:grid-cols-2">
              {[
                { t: "Encryption Commitments", b: "Personal and confidential data is protected with industry-standard encryption in transit and at rest. Encryption is applied across all data stores and communication channels." },
                { t: "Access Control Principles", b: "Access is granted on a least-privilege basis using role-based access control (RBAC) and multi-factor authentication (MFA). Access is reviewed and revoked promptly when no longer needed." },
                { t: "Data Classification Principle", b: "Data is classified by sensitivity — Public, Internal, Confidential and Restricted. The highest-sensitivity tiers receive the strictest handling and storage controls." },
                { t: "Backup & Recovery Commitment", b: "Automated, encrypted backups are maintained with defined recovery objectives agreed per contract, and recovery procedures are validated through periodic testing." },
                { t: "Cloud & Infrastructure Hardening", b: "Cloud workloads follow security best practices including network segmentation, strict access controls and automated vulnerability scanning, without disclosing internal configurations." },
                { t: "Incident Response Commitment", b: "Security incidents are triaged and contained promptly, documented with root-cause analysis, and communicated transparently to affected clients within agreed timelines." },
              ].map((item) => (
                <article key={item.t} className="card-glass rounded-2xl p-6">
                  <span className="font-mono-code text-[10px] uppercase tracking-widest text-[#ff062b]">Security Principle</span>
                  <h2 className="font-heading mt-1.5 text-lg font-bold text-white">{item.t}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{item.b}</p>
                </article>
              ))}
            </div>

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
