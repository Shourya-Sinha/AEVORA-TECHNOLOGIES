"use client";

import React, { useState } from "react";

type Node = { id: string; label: string; x: number; y: number; group: string };

/**
 * Connected digital-architecture visualization. Real technology groups as
 * interactive nodes joined by animated red data links. Hovering a node
 * highlights its connections — no cards, no grid.
 */
const NODES: Node[] = [
  { id: "frontend", label: "Next.js · React", x: 18, y: 30, group: "Engineering" },
  { id: "types", label: "TypeScript", x: 42, y: 18, group: "Engineering" },
  { id: "backend", label: "Node APIs", x: 42, y: 60, group: "Engineering" },
  { id: "db", label: "MongoDB", x: 64, y: 42, group: "Data" },
  { id: "cloud", label: "Cloud · DevOps", x: 80, y: 24, group: "Infrastructure" },
  { id: "ai", label: "AI · LLM", x: 80, y: 60, group: "Intelligence" },
  { id: "mobile", label: "React Native", x: 24, y: 78, group: "Product" },
  { id: "security", label: "Security", x: 56, y: 82, group: "Trust" },
  { id: "cms", label: "Headless CMS", x: 70, y: 78, group: "Product" },
];

const LINKS: [string, string][] = [
  ["frontend", "types"],
  ["frontend", "backend"],
  ["backend", "db"],
  ["backend", "ai"],
  ["cloud", "backend"],
  ["cloud", "ai"],
  ["frontend", "mobile"],
  ["security", "backend"],
  ["security", "db"],
  ["frontend", "cms"],
  ["db", "ai"],
  ["cms", "backend"],
];

export default function TechArchitecture() {
  const [hover, setHover] = useState<string | null>(null);

  const connected = (id: string) =>
    LINKS.filter(([a, b]) => a === id || b === id).map(([a, b]) => (a === id ? b : a));

  return (
    <section className="relative border-y border-white/10 bg-[#080303]/40 py-24">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="index-rail block text-[#FF3048]">/ 02 — ARCHITECTURE</span>
            <h2 className="type-display mt-3 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">
              The systems behind <span className="type-red">every build</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-[#807777]">
            Hover a node to trace how the engineering stack connects end to end.
          </p>
        </div>

        <div className="relative">
          <svg viewBox="0 0 100 100" className="h-[360px] w-full sm:h-[460px]" preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id="linkGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#ED102C" stopOpacity="0.1" />
                <stop offset="50%" stopColor="#FF3048" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#ED102C" stopOpacity="0.1" />
              </linearGradient>
            </defs>

            {/* links */}
            {LINKS.map(([a, b], i) => {
              const na = NODES.find((n) => n.id === a)!;
              const nb = NODES.find((n) => n.id === b)!;
              const dim = hover && hover !== a && hover !== b;
              const hot = hover === a || hover === b;
              return (
                <line
                  key={i}
                  x1={na.x}
                  y1={na.y}
                  x2={nb.x}
                  y2={nb.y}
                  stroke={hot ? "#FF3048" : "url(#linkGrad)"}
                  strokeWidth={hot ? 0.5 : 0.25}
                  strokeDasharray="1.5 1.5"
                  opacity={dim ? 0.15 : hot ? 1 : 0.6}
                  style={{ animation: `dash ${6 + (i % 4)}s linear infinite`, animationDelay: `${i * 0.3}s` }}
                />
              );
            })}

            {/* nodes */}
            {NODES.map((n) => {
              const isHot = hover === n.id;
              const isDim = hover && hover !== n.id && !connected(n.id).includes(hover);
              return (
                <g
                  key={n.id}
                  className="cursor-pointer"
                  onMouseEnter={() => setHover(n.id)}
                  onMouseLeave={() => setHover(null)}
                  opacity={isDim ? 0.35 : 1}
                  style={{ transition: "opacity 0.3s" }}
                >
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={isHot ? 3.4 : 2.6}
                    fill="#ED102C"
                    filter="drop-shadow(0 0 2.5px #ED102C)"
                  />
                  <text
                    x={n.x}
                    y={n.y - 4.5}
                    textAnchor="middle"
                    className="fill-[#FFFFFF]"
                    style={{ fontSize: 3.1, fontFamily: "Sora, sans-serif", fontWeight: 700, opacity: isHot ? 1 : 0.85 }}
                  >
                    {n.label}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="mt-4 flex flex-wrap gap-4">
            {Array.from(new Set(NODES.map((n) => n.group))).map((g) => (
              <span key={g} className="index-rail text-[#807777]">
                {g}
              </span>
            ))}
          </div>
        </div>
      </div>
      <style>{`@keyframes dash { to { stroke-dashoffset: -12; } }`}</style>
    </section>
  );
}
