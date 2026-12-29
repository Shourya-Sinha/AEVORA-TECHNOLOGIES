"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Full-viewport vivid futuristic background system with prominent
 * illustrative data-flow visuals (designed to be clearly visible,
 * not a near-black void):
 * - Bright drifting aurora gradient blobs (crimson / magenta / rose)
 * - Animated flowing horizontal & vertical light streaks
 * - Hex grid texture
 * - Square dot matrix
 * - 3D perspective receding floor grid
 * - Sweeping crimson scanline
 * - Prominent glowing data-flow nodes + connection arcs (network look)
 * - Floating glowing orbs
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
    <div ref={ref} className="fixed inset-0 -z-10 overflow-hidden bg-[#07060a]" aria-hidden="true">
      {/* Rich base gradient wash — colorful, not flat black */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 15% 10%, rgba(255,6,43,0.22), transparent 55%), " +
            "radial-gradient(ellipse 60% 50% at 85% 20%, rgba(255,40,110,0.18), transparent 55%), " +
            "radial-gradient(ellipse 70% 60% at 80% 90%, rgba(180,20,80,0.2), transparent 55%), " +
            "radial-gradient(ellipse 60% 50% at 20% 85%, rgba(255,6,43,0.16), transparent 55%), " +
            "linear-gradient(160deg, #120408 0%, #0a0610 40%, #07060a 100%)",
        }}
      />

      {/* Bright drifting aurora blobs */}
      <div className="aurora-bg">
        <div className="aurora-blob aurora-1" />
        <div className="aurora-blob aurora-2" />
        <div className="aurora-blob aurora-3" />
        <div className="aurora-blob aurora-4" />
      </div>

      {/* Floating glowing orbs (clearly visible) */}
      <Orb pos="top-left" color="rgba(255,6,43,0.5)" size={220} />
      <Orb pos="top-right" color="rgba(255,40,110,0.4)" size={260} />
      <Orb pos="bottom-left" color="rgba(180,20,80,0.45)" size={240} />
      <Orb pos="bottom-right" color="rgba(255,6,43,0.4)" size={200} />

      {/* Hex grid texture */}
      <div className="hex-bg" />

      {/* Flowing horizontal light streaks */}
      <div className="flow-h flow-h-1" />
      <div className="flow-h flow-h-2" />
      <div className="flow-h flow-h-3" />
      <div className="flow-h flow-h-4" />
      <div className="flow-h flow-h-5" />

      {/* Flowing vertical light streaks */}
      <div className="flow-v flow-v-1" />
      <div className="flow-v flow-v-2" />
      <div className="flow-v flow-v-3" />
      <div className="flow-v flow-v-4" />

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
          background: `radial-gradient(circle at ${spot.x}% ${spot.y}%, rgba(255,6,43,0.2), rgba(255,6,43,0.06) 25%, transparent 55%)`,
          transition: "background 0.3s ease",
          pointerEvents: "none",
        }}
      />

      {/* Subtle top & bottom vignette for depth (lighter so center stays vivid) */}
      <div
        className="absolute inset-x-0 top-0 h-32"
        style={{ background: "linear-gradient(to bottom, rgba(7,6,10,0.5), transparent)" }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-32"
        style={{ background: "linear-gradient(to top, rgba(7,6,10,0.5), transparent)" }}
      />
    </div>
  );
}

/** Floating glowing orb */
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
    "top-left": "-8% -6%",
    "top-right": "auto -6%",
    "bottom-left": "-8% auto",
    "bottom-right": "auto auto",
  };
  const rightFor = pos === "top-right" || pos === "bottom-right" ? "-8%" : "auto";
  const bottomFor = pos === "bottom-left" || pos === "bottom-right" ? "-6%" : "auto";
  return (
    <div
      className="absolute rounded-full blur-2xl"
      style={{
        width: size,
        height: size,
        top: positions[pos].split(" ")[0],
        left: positions[pos].split(" ")[1] === "auto" ? "auto" : positions[pos].split(" ")[1],
        right: rightFor,
        bottom: bottomFor,
        background: `radial-gradient(circle, ${color}, transparent 70%)`,
        animation: `orbFloat ${10 + (size % 5)}s ease-in-out infinite`,
        pointerEvents: "none",
      }}
    />
  );
}

/** Prominent data-flow network: glowing pulsing nodes + connection lines */
function DataFlowField() {
  const nodes = Array.from({ length: 20 });
  const positions = nodes.map((_, i) => ({
    left: 6 + ((i * 47) % 88),
    top: 6 + ((i * 61) % 88),
    delay: (i * 0.5).toFixed(2),
    dur: (3 + (i % 6)).toFixed(2),
    size: i % 3 === 0 ? 8 : 5,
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
              stroke="rgba(255,6,43,0.22)"
              strokeWidth="1"
              strokeDasharray="4 6"
              style={{ animation: `dataLine ${p.dur}s linear infinite`, animationDelay: `${p.delay}s` }}
            />
          );
        })}
      </svg>

      {/* Glowing pulsing data nodes */}
      {positions.map((p, i) => (
        <span
          key={`node-${i}`}
          className="absolute block rounded-full"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: "#ff062b",
            boxShadow: "0 0 14px 2px rgba(255,6,43,0.85)",
            animation: `dataNodePulse ${p.dur}s ease-in-out infinite`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      <style>{`
        @keyframes dataNodePulse {
          0%, 100% { opacity: 0.4; transform: scale(0.7); }
          50% { opacity: 1; transform: scale(1.5); }
        }
        @keyframes dataLine {
          0% { stroke-dashoffset: 0; opacity: 0.15; }
          50% { opacity: 0.45; }
          100% { stroke-dashoffset: -20; opacity: 0.15; }
        }
        @keyframes orbFloat {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.85; }
          50% { transform: translate(20px, -15px) scale(1.1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
