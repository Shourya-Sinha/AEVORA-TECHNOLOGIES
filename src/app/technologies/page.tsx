import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import GlassCard from "@/components/GlassCard";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

const STACK_GROUPS = [
  {
    name: "Frontend & Web",
    tag: "UI LAYER",
    items: ["React 19", "Next.js 15 (App Router)", "TypeScript 5", "Tailwind CSS v4", "Vue.js & Nuxt", "Framer Motion & WebGL"],
    illust: "software" as const,
  },
  {
    name: "Mobile Engineering",
    tag: "iOS & ANDROID",
    items: ["React Native", "Expo", "Flutter & Dart", "Kotlin (Android)", "Swift (iOS)", "Offline SQLite Sync"],
    illust: "mobile" as const,
  },
  {
    name: "Backend & APIs",
    tag: "CORE SERVICES",
    items: ["Node.js & NestJS", "Python & FastAPI", "Go (Golang)", "GraphQL & REST", "WebSockets & Socket.io", "OAuth2 / JWT / RBAC"],
    illust: "code" as const,
  },
  {
    name: "Databases & Storage",
    tag: "DATA LAYER",
    items: ["MongoDB & Atlas", "PostgreSQL", "MySQL & MariaDB", "Redis Cache", "Elasticsearch", "S3 / Object Storage"],
    illust: "database" as const,
  },
  {
    name: "Cloud & DevOps",
    tag: "INFRASTRUCTURE",
    items: ["AWS (EC2, ECS, Lambda)", "Google Cloud Platform", "Microsoft Azure", "Docker & Kubernetes", "Terraform IaC", "GitHub Actions CI/CD"],
    illust: "cloud" as const,
  },
  {
    name: "AI, ML & Automation",
    tag: "INTELLIGENCE",
    items: ["OpenAI & Anthropic APIs", "LangChain / LangGraph", "Private RAG Pipelines", "Vector DBs (Pinecone/Qdrant)", "OCR & Document Parsing", "WhatsApp Bot Automation"],
    illust: "ai" as const,
  },
  {
    name: "Security & QA",
    tag: "RELIABILITY",
    items: ["OWASP Top 10 Audits", "VAPT Penetration Testing", "Playwright & Cypress E2E", "JMeter Load Testing", "SIEM & Log Monitoring", "ISO 27001 / DPDP"],
    illust: "security" as const,
  },
  {
    name: "Design & Analytics",
    tag: "EXPERIENCE",
    items: ["Figma Design Systems", "Interactive Prototyping", "Power BI & Metabase", "Google Analytics 4", "Technical SEO Schema", "Core Web Vitals"],
    illust: "design" as const,
  },
];

export default async function TechnologiesPage() {
  const { content } = await getSiteContent();
  return (
    <div className="min-h-screen">
      <Navbar brandName={content.brand.name} tagline={content.brand.tagline} />
      <main>
        <PageHero
          crumb="Tech Stack"
          titleStart="Modern"
          titleRed="technology stack"
          titleEnd="built for speed & scale."
          subtitle="We choose proven, maintainable frameworks and cloud infrastructure tailored to your product lifecycle and budget."
        />

        <section className="py-16">
          <div className="mx-auto grid max-w-[1320px] gap-5 px-6 sm:grid-cols-2 lg:grid-cols-4">
            {STACK_GROUPS.map((g) => (
              <GlassCard key={g.name} illustration={g.illust} className="rounded-2xl p-6">
                <span className="font-mono-code text-[10px] tracking-widest text-[#ED102C]">{g.tag}</span>
                <h2 className="font-heading mt-2 text-lg font-bold text-white">{g.name}</h2>
                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  {g.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-zinc-300">
                      <span className="h-1.5 w-1.5 rounded-sm bg-[#ED102C]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link href="/services" className="btn-crimson inline-flex rounded-full px-8 py-3.5 text-sm font-semibold">
              Explore all 24+ services →
            </Link>
          </div>
        </section>
      </main>
      <Footer brand={content.brand} />
    </div>
  );
}
