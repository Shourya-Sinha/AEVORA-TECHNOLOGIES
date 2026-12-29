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
          titleEnd="& Controls Matrix"
          subtitle="Document ID: AEV-SEC-002 · ISO/IEC 27001:2022 Annex A aligned information security framework."
        />
        <section className="py-16">
          <div className="mx-auto max-w-5xl space-y-5 px-6">
            <div className="grid gap-5 md:grid-cols-2">
              {[
                { t: "Encryption Standards", b: "All data in transit is secured with TLS 1.3 (HSTS enforced). Data at rest across MongoDB, PostgreSQL, backups and object storage uses AES-256 encryption with rotated keys." },
                { t: "Access Control (RBAC & MFA)", b: "Least-privilege role-based access is enforced across Git, cloud consoles, CI/CD pipelines and production databases. Multi-factor authentication (MFA) is mandatory for every engineer." },
                { t: "Data Classification", b: "Assets are classified into Public, Internal, Confidential and Restricted tiers. Client credentials, API keys and PII are always treated as Restricted with zero plaintext storage." },
                { t: "Backup & Disaster Recovery", b: "Automated encrypted daily snapshots with 30-day retention across isolated regions. Target Recovery Point Objective (RPO) ≤ 24h and Recovery Time Objective (RTO) ≤ 4h, validated via restore drills." },
                { t: "Network & Cloud Hardening", b: "Zero-trust VPC segmentation, strict firewall allowlists, rate limiting, DDoS protection and automated vulnerability scanning for all cloud workloads." },
                { t: "Incident Response SLA", b: "Critical security incidents are triaged within 30 minutes, contained immediately, documented in a post-incident RCA report, and communicated transparently to affected clients within 24 hours." },
              ].map((item) => (
                <article key={item.t} className="card-glass rounded-2xl p-6">
                  <span className="font-mono-code text-[10px] uppercase tracking-widest text-[#ff062b]">ISO 27001 Control</span>
                  <h2 className="font-heading mt-1.5 text-lg font-bold text-white">{item.t}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{item.b}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer brand={content.brand} />
    </div>
  );
}
