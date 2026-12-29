"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectItem } from "@/lib/types";

/**
 * Cinematic portfolio: a horizontal, snap-scrolling rail of large project
 * panels with oversized typography and layered geometry. No small cards.
 */
export default function PortfolioRail({ projects }: { projects: ProjectItem[] }) {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="index-rail block text-[#FF3048]">/ 03 — SELECTED WORK</span>
            <h2 className="type-display mt-3 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">
              Platforms engineered to <span className="type-red">perform</span>
            </h2>
          </div>
          <span className="index-rail hidden text-[#807777] sm:block">Drag / scroll →</span>
        </div>
      </div>

      <div className="h-scroll flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4">
        {projects.map((p, idx) => {
          const flip = idx % 2 === 1;
          return (
            <article
              key={p.id}
              className="relative flex w-[86vw] shrink-0 snap-start flex-col overflow-hidden border border-[rgba(237,16,44,0.25)] sm:w-[520px]"
              style={{
                clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%)",
                background:
                  idx % 2 === 0
                    ? "linear-gradient(150deg, #160404 0%, #4d000e 55%, #080303 100%)"
                    : "linear-gradient(150deg, #0d0606 0%, #660013 55%, #140004 100%)",
              }}
            >
              <span className="a-corner tl" />
              <span className="a-corner br" />

              {/* Visual layer */}
              <div className="relative flex h-56 items-end justify-between p-6 sm:h-64">
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 border border-dashed border-[#ED102C]/30"
                  style={{ animation: `floatSlow ${5 + idx}s ease-in-out infinite` }}
                />
                <span className="font-mono-code rounded bg-[#ED102C]/90 px-3 py-1 text-[10px] font-semibold text-white">
                  {p.badge}
                </span>
                <span className="type-display text-5xl sm:text-6xl text-white/90">{p.metric}</span>
              </div>

              <div className="flex flex-1 flex-col justify-center p-6">
                <h3 className="type-display text-2xl sm:text-3xl">{p.title}</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#B9B0B0]">{p.description}</p>
                <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4">
                  <span className="font-mono-code text-[11px] text-[#FF3048]">{p.stack}</span>
                  <Link
                    href="/work"
                    className="magnetic ml-auto inline-flex items-center gap-2 border-b border-[rgba(237,16,44,0.4)] pb-1 text-xs font-semibold text-white transition hover:border-[#ED102C]"
                  >
                    Case study <ArrowUpRight className="h-3.5 w-3.5 text-[#FF3048]" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
        {/* trailing CTA panel */}
        <div
          className="flex w-[60vw] shrink-0 snap-start items-center justify-center border border-dashed border-[rgba(237,16,44,0.3)] p-10 sm:w-[360px]"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%)" }}
        >
          <div className="text-center">
            <p className="index-rail mb-3 text-[#807777]">More in the archive</p>
            <Link
              href="/work"
              className="magnetic inline-flex items-center gap-2 border-b border-[rgba(237,16,44,0.4)] pb-1 text-sm font-semibold text-white transition hover:border-[#ED102C]"
            >
              All case studies <ArrowUpRight className="h-4 w-4 text-[#FF3048]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
