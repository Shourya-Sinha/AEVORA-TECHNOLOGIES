"use client";

import React, { useState } from "react";
import { ProjectItem } from "@/lib/types";
import GlassCard from "@/components/GlassCard";

const CATS = ["All", "Web & Portals", "Mobile Apps", "ERP & CRM", "AI & Cloud"];

const ILLUST_MAP: Record<string, "software" | "mobile" | "database" | "cloud" | "ai"> = {
  "Web & Portals": "software",
  "Mobile Apps": "mobile",
  "ERP & CRM": "database",
  "AI & Cloud": "cloud",
};

export default function WorkExplorer({ projects }: { projects: ProjectItem[] }) {
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? projects : projects.filter((p) => p.category === cat);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {CATS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              cat === c
                ? "bg-[#ED102C] text-white shadow-[0_6px_20px_-6px_rgba(237,16,44,0.7)]"
                : "border border-white/10 bg-[#111116] text-zinc-400 hover:border-white/25 hover:text-white"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p, idx) => (
          <GlassCard key={p.id} illustration={ILLUST_MAP[p.category] ?? "software"} glow className="flex flex-col overflow-hidden rounded-2xl">
            <div
              className="flex h-36 items-end justify-between border-b border-white/10 p-5"
              style={{
                background:
                  idx % 2 === 0
                    ? "linear-gradient(135deg, #1b0005 0%, #4d000e 58%, #0c0c10 100%)"
                    : "linear-gradient(135deg, #0d0d12 0%, #660013 58%, #140004 100%)",
              }}
            >
              <span className="font-mono-code rounded-md bg-[#ED102C]/90 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white">
                {p.badge}
              </span>
              <span className="font-heading text-xl font-extrabold text-white">{p.metric}</span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-heading mb-2 text-lg font-bold text-white">{p.title}</h3>
              <p className="mb-4 flex-1 text-sm leading-relaxed text-zinc-400">{p.description}</p>
              <span className="font-mono-code text-xs text-[#ff2a4a]">{p.stack}</span>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
