"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Full-viewport, MAXIMALLY VIVID futuristic background system.
 * Designed to be unmistakably colorful and illustrative — never a
 * flat dark void. Every layer is pushed to high visibility:
 *
 * - Full-screen saturated crimson/magenta/rose color wash (not just corners)
 * - A strong central glow behind the content area
 * - Large bright drifting aurora blobs covering the whole viewport
 * - Larger floating glowing orbs
 * - Animated flowing horizontal & vertical light streaks (thick, bright)
 * - Hex grid + square dot matrix textures (clearly visible)
 * - 3D perspective receding floor grid
 * - Sweeping crimson scanline
 * - Prominent large glowing data-flow network nodes + connection arcs
 * - Interactive cursor spotlight
 */
export default function BackgroundFX() {
  const ref = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setSpot({
        x: ((e.clientX - r.left) / r.width) * 100,
        y: ((e.clientY - r.top) / r.height) * 100,
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div ref={ref} className="fixed inset-0 -z-10 overflow-hidden bg-[#0a0408]" aria-hidden="true">
      {/* Full-screen saturated base color wash — colorful across the whole screen */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 12% 12%, rgba(237,16,44,0.35), transparent 50%), " +
            "radial-gradient(ellipse 75% 60% at 88% 18%, rgba(255,40,110,0.32), transparent 50%), " +
            "radial-gradient(ellipse 80% 65% at 82% 88%, rgba(180,20,80,0.34), transparent 50%), " +
            "radial-gradient(ellipse 75% 60% at 18% 85%, rgba(237,16,44,0.3), transparent 50%), " +
            "linear-gradient(160deg, #1a0509 0%, #120409 45%, #0a0408 100%)",
        }}
      />

      {/* Strong central glow behind the content area */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(237,16,44,0.22), rgba(255,40,110,0.1) 40%, transparent 70%)",
        }}
      />

      {/* Large bright drifting aurora blobs covering the whole viewport */}
      <div className="aurora-bg">
        <div className="aurora-blob aurora-1" />
        <div className="aurora-blob aurora-2" />
        <div className="aurora-blob aurora-3" />
        <div className="aurora-blob aurora-4" />
        <div className="aurora-blob aurora-5" />
      </div>

      {/* Larger floating glowing orbs */}
      <Orb pos="top-left" color="rgba(237,16,44,0.6)" size={320} />
      <Orb pos="top-right" color="rgba(255,40,110,0.55)" size={360} />
      <Orb pos="bottom-left" color="rgba(180,20,80,0.6)" size={340} />
      <Orb pos="bottom-right" color="rgba(237,16,44,0.55)" size={300} />

      {/* Hex grid texture */}
      <div className="hex-bg" />

      {/* Flowing horizontal light streaks */}
      <div className="flow-h flow-h-1" />
      <div className="flow-h flow-h-2" />
      <div className="flow-h flow-h-3" />
      <div className="flow-h flow-h-4" />
      <div className="flow-h flow-h-5" />
      <div className="flow-h flow-h-6" />

      {/* Flowing vertical light streaks */}
      <div className="flow-v flow-v-1" />
      <div className="flow-v flow-v-2" />
      <div className="flow-v flow-v-3" />
      <div className="flow-v flow-v-4" />
      <div className="flow-v flow-v-5" />

      {/* Light grid lines */}
      <div className="light-lines-bg" />

      {/* Square dot matrix */}
      <div className="square-dots-bg absolute inset-0" />

      {/* 3D perspective receding floor grid */}
      <div className="perspective-floor">
        <div className="perspective-grid-plane" />
      </div>

      {/* Sweeping crimson scanline */}
      <div className="scanline-beam" />

      {/* Prominent illustrative data-flow network */}
      <DataFlowField />

      {/* Interactive cursor spotlight */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at ${spot.x}% ${spot.y}%, rgba(237,16,44,0.3), rgba(237,16,44,0.1) 22%, transparent 55%)`,
          transition: "background 0.3s ease",
          pointerEvents: "none",
        }}
      />

      {/* Light top & bottom vignette for depth (kept light so center stays vivid) */}
      <div
        className="absolute inset-x-0 top-0 h-40"
        style={{ background: "linear-gradient(to bottom, rgba(10,4,8,0.4), transparent)" }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-40"
        style={{ background: "linear-gradient(to top, rgba(10,4,8,0.4), transparent)" }}
      />
    </div>
  );
}

/** Large floating glowing orb */
function Orb({
  pos,
  color,
  size,
}: {
  pos: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  color: string;
  size: number;
}) {
  const positions: Record<string, string> = {
    "top-left": "-6% -4%",
    "top-right": "auto -4%",
    "bottom-left": "-6% auto",
    "bottom-right": "auto auto",
  };
  const rightFor = pos === "top-right" || pos === "bottom-right" ? "-6%" : "auto";
  const bottomFor = pos === "bottom-left" || pos === "bottom-right" ? "-4%" : "auto";
  return (
    <div
      className="absolute rounded-full blur-3xl"
      style={{
        width: size,
        height: size,
        top: positions[pos].split(" ")[0],
        left: positions[pos].split(" ")[1] === "auto" ? "auto" : positions[pos].split(" ")[1],
        right: rightFor,
        bottom: bottomFor,
        background: `radial-gradient(circle, ${color}, transparent 65%)`,
        animation: `orbFloat ${11 + (size % 5)}s ease-in-out infinite`,
        pointerEvents: "none",
      }}
    />
  );
}

/** Prominent data-flow network: large glowing pulsing nodes + connection lines */
function DataFlowField() {
  const nodes = Array.from({ length: 24 });
  const positions = nodes.map((_, i) => ({
    left: 4 + ((i * 43) % 92),
    top: 4 + ((i * 57) % 92),
    delay: (i * 0.45).toFixed(2),
    dur: (3 + (i % 7)).toFixed(2),
    size: i % 3 === 0 ? 12 : 8,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      {/* Connection lines (SVG) */}
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        {positions.map((p, i) => {
          const next = positions[(i + 5) % positions.length];
          return (
            <line
              key={`line-${i}`}
              x1={`${p.left}%`}
              y1={`${p.top}%`}
              x2={`${next.left}%`}
              y2={`${next.top}%`}
              stroke="rgba(237,16,44,0.3)"
              strokeWidth="1.2"
              strokeDasharray="5 7"
              style={{ animation: `dataLine ${p.dur}s linear infinite`, animationDelay: `${p.delay}s` }}
            />
          );
        })}
      </svg>

      {/* Large glowing pulsing data nodes */}
      {positions.map((p, i) => (
        <span
          key={`node-${i}`}
          className="absolute block rounded-full"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: "#ED102C",
            boxShadow: "0 0 20px 4px rgba(237,16,44,0.9), 0 0 40px 8px rgba(237,16,44,0.4)",
            animation: `dataNodePulse ${p.dur}s ease-in-out infinite`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      <style>{`
        @keyframes dataNodePulse {
          0%, 100% { opacity: 0.55; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.6); }
        }
        @keyframes dataLine {
          0% { stroke-dashoffset: 0; opacity: 0.25; }
          50% { opacity: 0.6; }
          100% { stroke-dashoffset: -24; opacity: 0.25; }
        }
        @keyframes orbFloat {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.95; }
          50% { transform: translate(24px, -18px) scale(1.12); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
