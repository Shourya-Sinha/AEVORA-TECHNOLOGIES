import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import PolicyBody, { PolicyBlock } from "@/components/PolicyBody";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

const BLOCKS: PolicyBlock[] = [
  {
    h: "STAGE 01 · Pre-Development Precautions",
    p: "Before any engineering begins, a series of precautions ensure the engagement is properly scoped, protected and set up for safe delivery. These checks prevent scope creep, unauthorised access and data exposure at the very start.",
    list: [
      "Signed written scope (SRS), acceptance criteria and data classification sheet",
      "NDA and IP ownership agreement executed with client and engineering team",
      "Threat-modelling and architecture blueprint reviewed for single points of failure",
      "Separate dev, staging and production environments with no shared credentials",
    ],
  },
  {
    h: "STAGE 02 · During Development Controls",
    p: "Throughout development, controls maintain code quality, data safety and transparency. Engineering proceeds in controlled sprints with security and quality built in, rather than bolted on at the end.",
    list: [
      "Feature-branch workflow with mandatory Pull Request reviews and CI gates",
      "Strict schema validation (Zod / Mongoose) for every request and write",
      "No production client data on local developer machines — synthetic seed data only",
      "Bi-weekly staging demos with documented feedback and risk-register updates",
    ],
  },
  {
    h: "STAGE 03 · Pre-Release Quality Gates",
    p: "Before any code reaches production, it must pass a comprehensive set of quality and security gates. Release is gated on evidence, not assumption, ensuring a reliable and secure go-live.",
    list: [
      "Full functional QA, mobile verification and API regression suite pass",
      "Dependency CVE audit, secret scan and OWASP Top 10 checklist sign-off",
      "Database backup snapshot taken immediately before migration or deployment",
      "Verified rollback plan tested for clean production revert within minutes",
    ],
  },
  {
    h: "STAGE 04 · Post-Development Post-Cautions",
    p: "After launch, ongoing cautions ensure the delivered system remains stable, secure and well-supported. The transition from build to steady-state operations is managed deliberately.",
    list: [
      "24/7 uptime, latency and error-rate monitoring with instant alert routing",
      "30-day hypercare window covering rapid bug triage and performance tuning",
      "Complete handover: architecture diagrams, runbooks, env map and API docs",
      "Post-project retrospective feeding lessons learned into the next ISO cycle",
    ],
  },
  {
    h: "Change & Exception Control",
    p: "Any deviation from this SOP — scope changes, environment changes or exception to a quality gate — must be documented, justified and approved. Exceptions are logged and reviewed so that deviations are controlled, visible and improved upon rather than hidden.",
    list: [
      "Documented, justified and approved deviations only",
      "Exception log maintained and reviewed",
      "Deviations visible and tracked to closure",
      "Lessons from exceptions fed back into SOP updates",
    ],
  },
  {
    h: "Roles & Accountability",
    p: "Clear ownership is essential to this SOP. Each stage assigns a responsible engineer or lead accountable for completing the precautions and controls, ensuring that no stage is skipped and that delivery remains accountable end to end.",
    list: [
      "Assigned owner for each SOP stage and control",
      "Engineering lead accountable for quality gates",
      "Project lead accountable for scope and change control",
      "Security owner accountable for security checklist sign-off",
    ],
  },
];

export default async function DevelopmentSopPage() {
  const { content } = await getSiteContent();
  return (
    <div className="min-h-screen">
      <Navbar brandName={content.brand.name} tagline={content.brand.tagline} />
      <main>
        <PageHero
          crumb="Development SOP"
          titleStart="Precaution &"
          titleRed="Post-Caution"
          titleEnd="Development SOP"
          subtitle="Document ID: AEV-SOP-004 · Mandatory checklists executed before, during and after every software engineering engagement."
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
