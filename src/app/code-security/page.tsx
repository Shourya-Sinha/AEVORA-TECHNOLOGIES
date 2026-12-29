import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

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
          <div className="mx-auto max-w-5xl grid gap-5 px-6 md:grid-cols-2">
            {[
              { c: "SEC-01", t: "OWASP Top 10 Mitigation", b: "Strict input validation (Zod/DTO schemas), parameterized queries / ODM protection against NoSQL & SQL injection, output encoding against XSS, and CSRF token/SameSite protections." },
              { c: "SEC-02", t: "Secrets & Env Management", b: "Zero API keys, passwords or tokens are ever committed to Git. Secrets are injected at runtime via encrypted environment vaults and monitored via automated secret scanning." },
              { c: "SEC-03", t: "Peer Code Review & Branch Protection", b: "Direct pushes to main/production branches are blocked. Every change requires a Pull Request, automated TypeScript/lint/test checks, and peer engineering review." },
              { c: "SEC-04", t: "Dependency & Supply-Chain Security", b: "Lockfiles are versioned strictly. Automated npm/pip vulnerability audits run in CI to flag and patch critical CVEs rapidly." },
              { c: "SEC-05", t: "Authentication & API Hardening", b: "Strong password hashing (bcrypt/Argon2), short-lived JWT/session cookies with HttpOnly & Secure flags, strict CORS allowlists and API rate limiting." },
              { c: "SEC-06", t: "Logging Without Leakage", b: "Structured audit logs capture auth events, errors and admin actions while stripping passwords, tokens, card numbers and sensitive PII from log streams." },
            ].map((item) => (
              <article key={item.c} className="card-glass rounded-2xl p-6">
                <span className="font-mono-code text-[11px] font-semibold text-[#ff062b]">{item.c}</span>
                <h2 className="font-heading mt-1.5 text-lg font-bold text-white">{item.t}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{item.b}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer brand={content.brand} />
    </div>
  );
}
