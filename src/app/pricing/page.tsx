import React from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import GlassCard from "@/components/GlassCard";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

const PLANS = [
  {
    name: "Starter Web",
    price: "₹35,000",
    period: "one-time starting",
    featured: false,
    desc: "Ideal for startups, portfolios and growing businesses needing a sharp, fast web presence.",
    features: ["Responsive Next.js / React site", "Up to 6 custom pages", "SEO-ready metadata & schema", "Contact form & lead capture", "30-day post-launch support"],
    illust: "design" as const,
  },
  {
    name: "Growth Product",
    price: "₹1,50,000",
    period: "project starting",
    featured: true,
    desc: "Best for full-stack web apps, mobile MVPs, custom SaaS products and client portals.",
    features: ["Custom UI/UX design system", "React / Next.js + Node / MongoDB", "Auth, RBAC & admin workflows", "Automated QA & CI/CD setup", "Two-week live sprint demos"],
    illust: "software" as const,
  },
  {
    name: "Enterprise Custom",
    price: "Custom",
    period: "tailored scope",
    featured: false,
    desc: "Built for ERPs, CRMs, AI automation suites, cloud migrations and multi-site platforms.",
    features: ["Dedicated solutions architect", "ERP / CRM / legacy integrations", "Security audits & VAPT", "High-availability cloud SLA", "Full IP & source-code ownership"],
    illust: "database" as const,
  },
  {
    name: "Managed IT & AMC",
    price: "₹8,000",
    period: "per month starting",
    featured: false,
    desc: "Keep your websites, apps, cloud servers and email systems monitored, patched and fast.",
    features: ["99.9% uptime monitoring", "Security patching & backups", "Priority helpdesk tickets", "Monthly health reports", "Flexible SLA tiers"],
    illust: "cloud" as const,
  },
];

export default async function PricingPage() {
  const { content } = await getSiteContent();
  return (
    <div className="min-h-screen">
      <Navbar brandName={content.brand.name} tagline={content.brand.tagline} />
      <main>
        <PageHero
          crumb="Pricing"
          titleStart="Transparent"
          titleRed="engagement models"
          titleEnd="with zero surprises."
          subtitle="Clear starting ranges aligned with Ananta's written-scope philosophy. Every project is quoted in writing before work begins."
        />

        <section className="py-16">
          <div className="mx-auto grid max-w-[1320px] gap-6 px-6 md:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((plan) => (
              <GlassCard
                key={plan.name}
                illustration={plan.illust}
                glow={plan.featured}
                className={`flex flex-col rounded-2xl p-7 ${
                  plan.featured ? "border-[#ED102C] shadow-[0_0_60px_-20px_rgba(237,16,44,0.5)]" : ""
                }`}
              >
                {plan.featured && (
                  <span className="font-mono-code mb-3 inline-block w-fit rounded-full bg-[#ED102C] px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                    Most Popular
                  </span>
                )}
                <h2 className="font-heading text-xl font-bold text-white">{plan.name}</h2>
                <p className="mt-3 font-heading text-3xl font-extrabold text-[#ED102C]">{plan.price}</p>
                <p className="font-mono-code text-[10px] uppercase tracking-wider text-zinc-500">{plan.period}</p>
                <p className="mt-4 text-xs leading-relaxed text-zinc-400">{plan.desc}</p>

                <ul className="mt-6 flex-1 space-y-2.5 border-t border-white/10 pt-5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-zinc-200">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ED102C]" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/contact?service=${encodeURIComponent(plan.name + " Plan")}`}
                  className={`mt-7 rounded-full px-5 py-2.5 text-center text-xs font-semibold transition ${
                    plan.featured
                      ? "btn-crimson"
                      : "border border-white/15 bg-white/5 text-white hover:border-[#ED102C] hover:bg-[#ED102C]/10"
                  }`}
                >
                  Request Quote
                </Link>
              </GlassCard>
            ))}
          </div>
        </section>
      </main>
      <Footer brand={content.brand} />
    </div>
  );
}
