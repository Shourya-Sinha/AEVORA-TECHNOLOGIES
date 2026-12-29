"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

// Client-only 3D scene — never SSR'd, eliminating any R3F hydration risk.
const HeroScene = dynamic(() => import("@/components/HeroSceneFull"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <span className="font-mono-code text-xs uppercase tracking-[0.3em] text-[#807777]">
        Loading environment
      </span>
    </div>
  ),
});

/** Full-viewport cinematic hero: 3D environment behind, huge typography overlaid. */
export default function HeroExperience({
  badge,
  titleStart,
  titleHighlight,
  titleEnd,
  subtitle,
  primaryCta,
  secondaryCta,
  points,
}: {
  badge: string;
  titleStart: string;
  titleHighlight: string;
  titleEnd: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  points: string[];
}) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setVisible(true), reduce ? 0 : 250);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-24">
      {/* Full-screen 3D environment */}
      <div className="absolute inset-0 -z-0">
        <HeroScene />
      </div>

      {/* Cinematic atmospheric layers for depth + legibility */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 60%, rgba(237,16,44,0.18), transparent 60%), " +
            "linear-gradient(to bottom, rgba(8,3,3,0.6) 0%, rgba(8,3,3,0) 30%, rgba(8,3,3,0) 50%, rgba(8,3,3,0.94) 100%)",
        }}
      />

      {/* Side vertical rails + corner geometry */}
      <div className="pointer-events-none absolute inset-0">
        <span className="a-corner tl" />
        <span className="a-corner tr" />
        <span className="a-corner bl" />
        <span className="a-corner br" />
        <div className="absolute left-6 top-1/2 hidden -translate-y-1/2 lg:block">
          <div className="flex flex-col items-center gap-3">
            <span className="index-rail rotate-180 [writing-mode:vertical-rl] text-[#807777]">
              AEVORA · DIGITAL ENGINE
            </span>
            <span className="arch-line" style={{ width: "1px", height: "120px", transform: "rotate(90deg)" }} />
          </div>
        </div>
        <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 lg:block">
          <div className="flex flex-col items-center gap-3">
            <span className="index-rail text-[#FF3048]">SYS.001 — ONLINE</span>
            <span className="arch-line" style={{ width: "1px", height: "120px", transform: "rotate(90deg)" }} />
          </div>
        </div>
      </div>

      {/* Integrated typography */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 lg:px-10">
        <div className="mb-5 flex items-center gap-3">
          <span className="index-rail text-[#FF3048]">/ 00 — ENGINE</span>
          <span className="arch-line" />
        </div>

        <p className="index-rail mb-4 text-[#B9B0B0]">{badge}</p>

        <h1 className={`type-display max-w-5xl ${visible ? "is-visible" : ""}`}>
          <span className="mask-line"><span style={{ transitionDelay: "0.05s" }}>{titleStart}</span></span>
          <span className="mask-line text-red"><span style={{ transitionDelay: "0.15s" }}>{titleHighlight}</span></span>
          <span className="mask-line"><span style={{ transitionDelay: "0.25s" }}>{titleEnd}</span></span>
        </h1>

        <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#B9B0B0] sm:text-base">
          {subtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link href="/services" className="magnetic a-btn text-sm">
            {primaryCta} <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/contact" className="magnetic inline-flex items-center gap-2 border-b border-[rgba(237,16,44,0.4)] pb-1 text-sm font-semibold text-white transition hover:border-[#ED102C]">
            {secondaryCta} <ArrowUpRight className="h-4 w-4 text-[#FF3048]" />
          </Link>
        </div>

        {/* Stat strip integrated into the scene */}
        <div className="mt-12 flex flex-wrap items-end justify-between gap-6 border-t border-white/10 pt-5">
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {points.map((pt, i) => (
              <li key={i} className="flex items-center gap-2 text-xs text-[#B9B0B0]">
                <span className="h-1.5 w-1.5 bg-[#ED102C] shadow-[0_0_8px_#ED102C]" />
                {pt}
              </li>
            ))}
          </ul>
          <span className="index-rail hidden text-[#807777] sm:block">Scroll ↓</span>
        </div>
      </div>
    </section>
  );
}
