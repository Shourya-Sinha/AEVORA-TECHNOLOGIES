import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

const SECTIONS = [
  {
    h: "1. Introduction & Scope",
    p: "This Privacy Policy explains how AEVORA Technologies, a software and digital engineering subdivision of Ananta Infratech Solutions, collects, uses, stores, protects, retains and disposes of personal data in connection with our websites, software products, mobile applications, APIs, client portals and services. This Policy applies to all visitors, enquiry submitters, clients, prospective clients and staff, and to all personal data processed by or on behalf of AEVORA Technologies. By interacting with our digital properties or submitting information to us, you acknowledge that your data will be handled in accordance with this Policy.",
  },
  {
    h: "2. Data Controller & Governance",
    p: "The data controller responsible for personal data processing is Ananta Infratech Solutions (hereinafter referred to as the company), operating through its subdivision AEVORA Technologies. Our Data Protection function oversees all privacy-related decisions, reviews and incident response. The designated Data Protection contact is available via email at support@anantainfratechsolutions.com or by phone at +91 7488348576 / 0612-2331998. Any questions, requests or complaints regarding this Policy can be raised through these channels and will be acknowledged within five business days.",
  },
  {
    h: "3. Data We Collect",
    p: "We collect only the personal data strictly necessary for our legitimate business purposes. This includes: (a) Contact data — name, work email, mobile or landline number, WhatsApp identifier, company name, job title and organisational address; (b) Enquiry data — project requirements, service selections, message content and attachments submitted through contact forms or request portals; (c) Account data — credentials created for client portals, including usernames and password hashes (never plain-text); (d) Transaction and billing data — project contract terms, invoice records and tax-related identifiers required for statutory compliance; (e) Technical and usage telemetry — IP address, browser type and version, operating system, page load metrics, click patterns and error logs, used for security monitoring and service reliability.",
  },
  {
    h: "4. Lawful Basis for Processing",
    p: "We process your personal data on the following lawful bases under applicable data protection law, including India's Digital Personal Data Protection (DPDP) Act 2023: (a) Consent — where you have given clear, freely given, specific, informed and unambiguous consent, such as when submitting a contact form or requesting information; (b) Contract performance — where processing is necessary to perform a contract for a service you have requested, including project delivery, billing and support; (c) Legal obligation — where we must retain data for tax, GST, accounting and statutory record-keeping; and (d) Legitimate interests — for security logging, fraud prevention and service improvement, provided such interests do not override your rights and interests. We will never process your data on the basis of consent for optional purposes where a contractual or legitimate-interest basis already applies.",
  },
  {
    h: "5. Purposes of Processing",
    p: "We use personal data exclusively for the following purposes: responding to enquiries and preparing proposals, quotations and statements of work; delivering contracted software, web, mobile, cloud, AI and IT services; administering project accounts, invoices and payments; communicating project updates, service notices and support responses; maintaining security logs, detecting and preventing fraud, abuse and unauthorised access; fulfilling statutory tax and financial compliance obligations; and continuously improving our products, user experience and service reliability. We do not use personal data for cross-context behavioural advertising, and we do not sell, broker, rent or otherwise share personal data with third parties for their own independent marketing purposes.",
  },
  {
    h: "6. Sharing & Disclosure of Data",
    p: "We disclose personal data only in limited circumstances: (a) To authorised personnel, contractors and engineers within AEVORA Technologies and Ananta Infratech Solutions who require access to perform their assigned duties, under confidentiality undertakings; (b) To trusted service providers such as cloud hosting providers, payment gateways and communication platform providers, strictly to the extent necessary to deliver services and under written confidentiality and data-processing agreements; (c) Where required by applicable law, regulation, legal process or a valid governmental order, including for tax, audit or lawful investigation purposes; and (d) To protect and defend the rights, property or safety of AEVORA Technologies, Ananta Infratech Solutions, our clients or the public. In all cases, such disclosure is limited to the minimum data necessary and is logged for audit purposes.",
  },
  {
    h: "7. Data Security & Safeguards",
    p: "We implement organisational and technical safeguards designed to protect personal data against unauthorised access, alteration, disclosure, destruction or loss. These include encryption in transit over TLS-encrypted channels, encryption at rest for stored data and backups, multi-factor authentication (MFA) and role-based access control (RBAC) on internal systems, least-privilege access policies, automated security logging and monitoring, regular vulnerability scanning, secure code review practices and incident response procedures. Physical access to our offices in Patna and Mumbai is restricted, and device-level protections including screen locks, encryption and approved security software are enforced on all company-issued equipment.",
  },
  {
    h: "8. International Data Transfers",
    p: "Personal data is primarily processed within India. Where cloud hosting or communication service providers process data outside India, we ensure that such transfers are conducted under appropriate safeguards, including contractual clauses with service providers that require a level of protection consistent with this Policy and applicable data protection law. We will disclose to you, where reasonably possible, the principal regions where your data is stored or processed and will not transfer personal data to a jurisdiction without adequate protections without your informed consent where required.",
  },
  {
    h: "9. Data Retention & Disposal",
    p: "We retain personal data only for as long as necessary to fulfill the purposes described in this Policy, comply with legal obligations and exercise or defend legal claims. Enquiry and contact records are retained for up to 24 months unless converted into an active client engagement. Client project records, contracts, invoices and source-code delivery artefacts are retained per contractual service-level agreements and statutory financial and tax retention requirements. Once the retention period expires, data is either securely erased using verified deletion methods, anonymised so that it can no longer identify an individual, or archived under restricted access solely for the minimum period required by law. Deletion events are recorded in our internal data disposal register.",
  },
  {
    h: "10. Your Rights as a Data Subject",
    p: "Under applicable data protection law, including the DPDP Act 2023, you have the right to: (a) request confirmation of whether your personal data is being processed and access to a description of the processing; (b) request correction of inaccurate or incomplete personal data; (c) request erasure or deletion of your personal data where it is no longer necessary for the original purpose, where consent is withdrawn, or where processing is unlawful; (d) request restriction or object to certain processing activities, including automated processing; (e) request portability or a copy of your personal data in a structured, commonly used, machine-readable format; (f) withdraw consent at any time, subject to lawful limitations; and (g) lodge a complaint with our Grievance Officer or with the relevant data protection regulator. To exercise any of these rights, contact us at support@anantainfratechsolutions.com. We respond to valid requests within 15 business days, free of charge, unless a request is manifestly unfounded or excessive.",
  },
  {
    h: "11. Grievance, Redressal & Escalation",
    p: "If you have any concern about our handling of your personal data or wish to exercise a data protection right, you may contact our Grievance Officer: Ananta Infratech Solutions / AEVORA Technologies · Email: support@anantainfratechsolutions.com · Mobile: +91 7488348576 · Landline: 0612-2331998. We will acknowledge your grievance within five business days and provide a substantive response within 15 business days. If you remain unsatisfied, you may escalate your complaint to the designated data protection authority in accordance with applicable law.",
  },
  {
    h: "12. Children's Privacy",
    p: "Our websites and services are not directed at children under the age of 18. We do not knowingly collect, process or maintain personal data of children. If we become aware that we have inadvertently collected personal data of a child, we will take prompt steps to verify the lawful basis for such processing and, where no such basis exists, securely delete the data. If you believe a child has provided us with personal data, please contact us immediately for removal.",
  },
  {
    h: "13. Third-Party Links & Services",
    p: "Our websites and applications may contain links to third-party websites, platforms or services. We are not responsible for the privacy practices, content or security of those third parties. When you engage with a third-party service through our platforms — for example, a payment gateway, analytics provider or communication tool — you may be subject to that provider's own privacy policy. We select third-party providers based on their data protection practices and require them to maintain appropriate safeguards, but we recommend reviewing their policies directly.",
  },
  {
    h: "14. Cookies & Similar Technologies",
    p: "Our websites use cookies and similar technologies (including web beacons and local storage) to maintain session state, remember your preferences and gather anonymous aggregate usage data for performance and security purposes. We use essential cookies required for the operation of our site, and, where applicable, analytics and functionality cookies that enhance user experience. You may manage or withdraw your consent for non-essential cookies through your browser settings or any consent mechanism provided on our websites. Disabling cookies may affect some functionality but will not prevent you from accessing our core content.",
  },
  {
    h: "15. Changes to This Policy",
    p: "We may update or revise this Privacy Policy from time to time to reflect changes in our practices, legal obligations or service offerings. Material changes will be notified through a prominent notice on our websites or via direct communication to affected data subjects where appropriate. We encourage you to review this Policy periodically. The effective date of the current version of this Policy is shown in the document-control header on this page, and the latest revision supersedes all prior versions.",
  },
  {
    h: "16. Contact & Data Protection Officer",
    p: "For any privacy-related enquiry, data protection request, consent withdrawal or grievance, please contact us: Data Protection Desk — AEVORA Technologies, a subdivision of Ananta Infratech Solutions. Email: support@anantainfratechsolutions.com · Mobile: +91 7488348576 · Landline: 0612-2331998 · Locations: Patna, Bihar & Mumbai, India. We are committed to handling all data protection matters transparently, responsibly and in full compliance with applicable law.",
  },
];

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
          subtitle="Document ID: AEV-PRV-001 · Version 3.0 · Aligned with India's Digital Personal Data Protection (DPDP) Act 2023 & ISO/IEC 27001. Comprehensive data protection disclosure."
        />
        <section className="py-16">
          <div className="mx-auto max-w-4xl space-y-5 px-6">
            {SECTIONS.map((s) => (
              <article key={s.h} className="card-glass rounded-2xl p-6 sm:p-7">
                <h2 className="font-heading mb-2.5 text-lg font-bold text-white">{s.h}</h2>
                <p className="text-sm leading-relaxed text-zinc-400">{s.p}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer brand={content.brand} />
    </div>
  );
}
