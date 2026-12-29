import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function PrivacyPolicyPage() {
  const { content } = await getSiteContent();
  return (
    <div className="min-h-screen">
      <Navbar brandName={content.brand.name} tagline={content.brand.tagline} />
      <main>
        <PageHero
          crumb="Privacy Policy"
          titleStart="Privacy"
          titleRed="Policy"
          titleEnd="& Data Protection Notice"
          subtitle="Document ID: AEV-PRV-001 · Version 2.0 · Aligned with India's Digital Personal Data Protection (DPDP) Act 2023 & ISO/IEC 27001."
        />
        <section className="py-16">
          <div className="mx-auto max-w-4xl space-y-6 px-6 text-sm leading-relaxed text-zinc-300">
            {[
              {
                h: "1. Scope & Data Controller",
                p: "This Privacy Policy governs all websites, software products, mobile applications, APIs and client portals operated by AEVORA Technologies, a subdivision of Ananta Infratech Solutions. Questions may be directed to our Data Protection desk at support@anantainfratechsolutions.com or +91 7488348576.",
              },
              {
                h: "2. Information We Collect",
                p: "We collect only data strictly necessary for business communication and service delivery: (a) Contact identifiers (name, work email, phone/WhatsApp, company name); (b) Project enquiry details submitted via forms; (c) Technical telemetry (IP address, browser type, page load metrics) for security monitoring and uptime assurance.",
              },
              {
                h: "3. Purpose & Lawful Basis",
                p: "Personal data is processed exclusively to respond to enquiries, prepare proposals and statements of work, deliver contracted software/IT services, maintain security logs, fulfill statutory tax/GST obligations, and improve service reliability. We never sell or broker personal data to third parties.",
              },
              {
                h: "4. Data Retention & Disposal",
                p: "Enquiry records are retained for up to 24 months unless converted into an active client engagement. Project records and source-code logs are retained per contractual SLA and statutory requirements. Expired records are securely purged or anonymized.",
              },
              {
                h: "5. Security Safeguards",
                p: "All personal data is transmitted over TLS 1.3 encrypted channels, stored in access-controlled databases with AES-256 encryption at rest, protected by role-based access controls (RBAC) and logged for audit review.",
              },
              {
                h: "6. Your Rights",
                p: "Under applicable privacy laws including the DPDP Act 2023, you may request access to, correction of, export of, or deletion of your personal data by emailing support@anantainfratechsolutions.com. Valid requests are processed within 15 business days.",
              },
              {
                h: "7. Grievance & Escalation",
                p: "Grievance Officer — AEVORA Technologies / Ananta Infratech Solutions · Email: support@anantainfratechsolutions.com · Mobile: +91 7488348576 · Landline: 0612-2331998.",
              },
            ].map((s) => (
              <article key={s.h} className="card-glass rounded-2xl p-6 sm:p-7">
                <h2 className="font-heading mb-2.5 text-lg font-bold text-white">{s.h}</h2>
                <p className="text-zinc-400">{s.p}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer brand={content.brand} />
    </div>
  );
}
