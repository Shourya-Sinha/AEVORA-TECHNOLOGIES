import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import PolicyBody, { PolicyBlock } from "@/components/PolicyBody";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

const BLOCKS: PolicyBlock[] = [
  {
    h: "1. OWASP Top 10 Mitigation",
    p: "All AEVORA code follows secure-development practices aligned to the OWASP Top 10. Input is strictly validated using schema validation (Zod / Mongoose DTOs), queries use parameterised approaches or ORM protection against NoSQL and SQL injection, output is encoded to prevent cross-site scripting (XSS), and cross-site request forgery (CSRF) is mitigated through tokens and SameSite cookie attributes.",
    list: [
      "Schema validation on every request and write",
      "Parameterised queries / ORM injection protection",
      "Output encoding against cross-site scripting",
      "CSRF token and SameSite cookie protections",
    ],
  },
  {
    h: "2. Secrets & Environment Management",
    p: "API keys, passwords, tokens and connection strings are never committed to source code or configuration files. Secrets are injected at runtime through encrypted environment-management tools and are rotated regularly. Automated secret-scanning runs in CI to prevent accidental credential leakage before code is merged.",
    list: [
      "No secrets in source code or config files",
      "Runtime injection via encrypted env management",
      "Regular secret rotation",
      "Automated secret scanning in CI",
    ],
  },
  {
    h: "3. Peer Code Review & Branch Protection",
    p: "Direct pushes to protected production branches are blocked. Every change is submitted through a Pull Request, reviewed by a peer engineer, and must pass automated type-checking, linting and test checks before merging. Reviews focus on correctness, security, maintainability and adherence to agreed standards.",
    list: [
      "Branch protection on production branches",
      "Mandatory Pull Request and peer review",
      "Automated type, lint and test gates before merge",
      "Review focus on correctness and security",
    ],
  },
  {
    h: "4. Dependency & Supply-Chain Security",
    p: "Dependencies are pinned with lockfiles and audited for known vulnerabilities before and after integration. Automated dependency audits run in CI to flag critical CVEs, and affected dependencies are upgraded or remediated promptly. Provenance and licensing are considered when selecting third-party packages.",
    list: [
      "Pinned dependencies with lockfiles",
      "Pre- and post-integration vulnerability audits",
      "Automated CVE flagging in CI",
      "Prompt upgrade and remediation of affected packages",
    ],
  },
  {
    h: "5. Authentication & API Hardening",
    p: "Authentication uses strong password hashing (bcrypt / Argon2) and short-lived, signed session tokens (JWT) with HttpOnly and Secure cookie attributes. API endpoints enforce authentication, authorisation and rate limiting. Cross-Origin Resource Sharing (CORS) is strictly allowlisted to prevent unauthorised access from untrusted origins.",
    list: [
      "Strong password hashing (bcrypt / Argon2)",
      "Short-lived signed tokens with secure cookies",
      "Authentication, authorisation and rate limiting on APIs",
      "Strictly allowlisted CORS configuration",
    ],
  },
  {
    h: "6. Logging Without Leakage",
    p: "Structured audit logs capture authentication events, errors and administrative actions to support security monitoring and incident investigation. Logs are carefully sanitized to ensure passwords, tokens, card numbers and other sensitive personal data are never written in plain text, balancing observability with data protection.",
    list: [
      "Structured logs for auth, errors and admin actions",
      "Logs support security monitoring and investigation",
      "Sensitive data sanitized from log output",
      "No plain-text secrets in log streams",
    ],
  },
  {
    h: "7. Security Testing & Release Gates",
    p: "Security testing is integrated into the delivery pipeline. Before release, code passes static and dependency security checks, and critical releases undergo review against the OWASP checklist. Security findings block release until remediated, ensuring insecure code does not reach production.",
    list: [
      "Static and dependency security checks in CI",
      "OWASP checklist review for critical releases",
      "Security findings block release until fixed",
      "Insecure code prevented from reaching production",
    ],
  },
];

export default async function CodeSecurityPage() {
  const { content } = await getSiteContent();
  return (
    <div className="min-h-screen">
      <Navbar brandName={content.brand.name} tagline={content.brand.tagline} />
      <main>
        <PageHero
          crumb="Code Security"
          titleStart="Secure Coding"
          titleRed="& AppSec"
          titleEnd="Standard"
          subtitle="Document ID: AEV-DEV-003 · Mandatory engineering safeguards preventing vulnerabilities before code reaches production."
        />
        <section className="py-16">
          <div className="mx-auto max-w-5xl px-6">
            <PolicyBody blocks={BLOCKS} />
          </div>
        </section>
      </main>
      <Footer brand={content.brand} />
    </div>
  );
}
