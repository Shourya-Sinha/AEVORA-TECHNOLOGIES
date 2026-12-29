"use client";

import React, { useState } from "react";

export default function Hero3DVisual({
  parentCompany,
  serviceCount,
}: {
  parentCompany: string;
  serviceCount: number;
}) {
  const [tilt, setTilt] = useState({ x: -6, y: 8 });

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: -py * 16, y: px * 18 });
  }

  function onLeave() {
    setTilt({ x: -6, y: 8 });
  }

  return (
    <div
      className="relative flex min-h-[430px] items-center justify-center"
      style={{ perspective: "1200px" }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {/* Holographic backdrop grid */}
      <div
        className="absolute inset-0 -z-10 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,6,43,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,6,43,0.15) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      {/* Orbiting 3D rings */}
      <div className="orbit-ring orbit-ring-1" aria-hidden="true" />
      <div className="orbit-ring orbit-ring-2" aria-hidden="true" />

      {/* 3D rotating crimson wireframe cube floating behind top-right */}
      <div className="cube-scene absolute -top-4 right-2 hidden sm:block" aria-hidden="true">
        <div className="cube-3d">
          <div className="cube-face face-front" />
          <div className="cube-face face-back" />
          <div className="cube-face face-right" />
          <div className="cube-face face-left" />
          <div className="cube-face face-top" />
          <div className="cube-face face-bottom" />
        </div>
      </div>

      {/* Interactive 3D tilted holographic code card */}
      <div
        className="relative z-10 w-full overflow-hidden rounded-2xl border border-[#ff062b]/40 bg-gradient-to-br from-[#1a1820]/90 via-[#0c0c12]/95 to-[#08080b]/95 p-6 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95),0_0_90px_-20px_rgba(255,6,43,0.55)] backdrop-blur-xl transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Top glossy sheen + holographic sweep */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-tr from-transparent via-white/[0.05] to-transparent" />
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-50"
          style={{
            background:
              "linear-gradient(115deg, transparent 40%, rgba(255,6,43,0.12) 50%, transparent 60%)",
            animation: "flowH 6s linear infinite",
          }}
        />

        <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff062b] shadow-[0_0_10px_#ff062b]" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="font-mono-code ml-2 text-xs text-zinc-400">aevora-3d-engine · live</span>
          </div>
          <span className="font-mono-code rounded border border-[#ff062b]/40 bg-[#ff062b]/10 px-2 py-0.5 text-[10px] text-[#ff4764]">
            v15.2
          </span>
        </div>

        <div className="font-mono-code space-y-1.5 text-xs leading-7 text-zinc-300 sm:text-[13px]">
          <p className="text-zinc-500">// {parentCompany} — Digital Division</p>
          <p>
            <span className="font-medium text-[#ff2e4d]">import</span> {"{ engineer, scale3D }"}{" "}
            <span className="font-medium text-[#ff2e4d]">from</span>{" "}
            <span className="text-white">&apos;@aevora/core&apos;</span>;
          </p>
          <p>
            <span className="font-medium text-[#ff2e4d]">const</span> system = engineer({"{"}
          </p>
          <p className="pl-5">
            ui: <span className="text-white">&apos;3d-obsidian-crimson&apos;</span>,
          </p>
          <p className="pl-5">
            stack: [<span className="text-white">&apos;nextjs&apos;</span>, <span className="text-white">&apos;ts&apos;</span>,{" "}
            <span className="text-white">&apos;mongodb&apos;</span>],
          </p>
          <p className="pl-5">
            services: <span className="font-bold text-[#ff2e4d]">{serviceCount}</span>, cms:{" "}
            <span className="text-white">&apos;live-preview&apos;</span>
          </p>
          <p>{"});"}</p>
          <p>scale3D(system).deploy();</p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <span className="font-mono-code rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] text-zinc-300">
            60fps animations ✓
          </span>
          <span className="font-mono-code rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] text-zinc-300">
            mongodb ✓
          </span>
          <span className="font-mono-code rounded-full border border-[#ff062b]/50 bg-[#ff062b]/15 px-3 py-1 text-[10px] text-[#ff4764]">
            live ◉
          </span>
        </div>
      </div>

      {/* Floating 3D KPI Badges */}
      <div className="animate-float-slow absolute -bottom-3 left-2 z-20 hidden rounded-xl border border-[#ff062b]/35 bg-[#111116]/90 px-4 py-3 shadow-[0_20px_50px_-10px_rgba(255,6,43,0.45)] backdrop-blur-xl sm:block">
        <p className="font-heading text-2xl font-extrabold text-[#ff062b]">{serviceCount}+</p>
        <p className="text-[10px] uppercase tracking-wider text-zinc-400">IT Services</p>
      </div>
      <div className="animate-float-slow-delay absolute -bottom-5 right-4 z-20 hidden rounded-xl border border-white/15 bg-[#111116]/90 px-4 py-3 shadow-2xl backdrop-blur-xl sm:block">
        <p className="font-heading text-2xl font-extrabold text-white">
          99.9<span className="text-[#ff062b]">%</span>
        </p>
        <p className="text-[10px] uppercase tracking-wider text-zinc-400">Uptime SLA</p>
      </div>
    </div>
  );
}
