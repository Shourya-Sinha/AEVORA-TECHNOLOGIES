"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { ServiceItem } from "@/lib/types";
import GlassCard from "@/components/GlassCard";

const ILLUST_MAP: Record<string, "software" | "mobile" | "cloud" | "ai" | "security" | "design" | "database"> = {
  Software: "software",
  Mobile: "mobile",
  Enterprise: "database",
  "AI & Data": "ai",
  Cloud: "cloud",
  Security: "security",
  "Design & Growth": "design",
  "Managed IT": "cloud",
};

const CATEGORIES = [
  "All",
  "Software",
  "Mobile",
  "Enterprise",
  "AI & Data",
  "Cloud",
  "Security",
  "Design & Growth",
  "Managed IT",
];

export default function ServicesExplorer({ services }: { services: ServiceItem[] }) {
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((s) => {
      const okCat = cat === "All" || s.category === cat;
      const okQ =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.features.some((f) => f.toLowerCase().includes(q));
      return okCat && okQ;
    });
  }, [services, cat, query]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#111116]/85 p-4 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => {
            const active = cat === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-[#ED102C] text-white shadow-[0_6px_20px_-6px_rgba(237,16,44,0.7)]"
                    : "border border-white/10 text-zinc-400 hover:border-white/25 hover:text-white"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ERP, AI, Cloud, SEO..."
            className="w-full rounded-full border border-white/15 bg-[#080303] py-2 pl-10 pr-4 text-sm text-white placeholder-zinc-500 outline-none focus:border-[#ED102C]"
          />
        </div>
      </div>

      <p className="font-mono-code mb-6 text-xs text-zinc-400">
        Showing <span className="font-semibold text-[#ED102C]">{filtered.length}</span> of {services.length} IT &amp; software services
      </p>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((s) => (
          <GlassCard key={s.id} illustration={ILLUST_MAP[s.category] ?? "software"} className="flex flex-col rounded-2xl p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono-code text-xs font-semibold text-[#ED102C]">{s.number}</span>
              <span className="font-mono-code rounded-full border border-white/10 bg-[#080303]/40 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-zinc-400">
                {s.category}
              </span>
            </div>
            <h3 className="font-heading mb-2 text-lg font-bold text-white">{s.title}</h3>
            <p className="mb-4 flex-1 text-sm leading-relaxed text-zinc-400">{s.description}</p>
            <ul className="mb-5 space-y-1.5">
              {s.features.map((f, idx) => (
                <li key={idx} className="flex items-center gap-2 text-xs text-zinc-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ED102C]" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4">
              <span className="font-mono-code text-xs font-medium text-white">{s.price}</span>
              <Link
                href={`/contact?service=${encodeURIComponent(s.title)}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#ff2a4a] transition hover:gap-2"
              >
                Enquire <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
