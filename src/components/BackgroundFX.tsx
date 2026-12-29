"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Full-viewport futuristic background system with illustrative data-flow
 * visuals:
 * - Drifting aurora gradient blobs
 * - Animated flowing horizontal & vertical light streaks
 * - Hex grid texture
 * - Square dot matrix
 * - 3D perspective receding floor grid
 * - Sweeping crimson scanline
 * - Illustrative data-flow particles + connection arcs (network look)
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
    <div ref={ref} className="fixed inset-0 -z-10 overflow-hidden bg-[#050507]" aria-hidden="true">
      {/* Base gradient wash (not pure black) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 20% 0%, rgba(255,6,43,0.1), transparent 50%), radial-gradient(ellipse at 80% 100%, rgba(120,20,80,0.12), transparent 50%), radial-gradient(ellipse at 50% 50%, rgba(20,10,30,0.6), #050507 80%)",
        }}
      />

      {/* Aurora drifting blobs */}
      <div className="aurora-bg">
        <div className="aurora-blob aurora-1" />
        <div className="aurora-blob aurora-2" />
        <div className="aurora-blob aurora-3" />
      </div>

      {/* Hex grid texture */}
      <div className="hex-bg" />

      {/* Flowing horizontal light streaks */}
      <div className="flow-h flow-h-1" />
      <div className="flow-h flow-h-2" />
      <div className="flow-h flow-h-3" />
      <div className="flow-h flow-h-4" />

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

      {/* Sweeping scanline */}
      <div className="scanline-beam" />

      {/* Illustrative data-flow network: drifting particles + connection lines */}
      <DataFlowField />

      {/* Interactive cursor spotlight */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at ${spot.x}% ${spot.y}%, rgba(255,6,43,0.12), rgba(255,6,43,0.04) 25%, transparent 55%)`,
          transition: "background 0.3s ease",
          pointerEvents: "none",
        }}
      />

      {/* Top & bottom vignette for depth */}
      <div
        className="absolute inset-x-0 top-0 h-40"
        style={{ background: "linear-gradient(to bottom, rgba(5,5,7,0.7), transparent)" }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-40"
        style={{ background: "linear-gradient(to top, rgba(5,5,7,0.7), transparent)" }}
      />
    </div>
  );
}

/** Illustrative data-flow network: floating pulsing nodes + drifting connection lines */
function DataFlowField() {
  const nodes = Array.from({ length: 14 });
  // Pre-compute drifting positions
  const positions = nodes.map((_, i) => ({
    left: 8 + ((i * 73) % 84),
    top: 10 + ((i * 41) % 80),
    delay: (i * 0.7).toFixed(2),
    dur: (4 + (i % 5)).toFixed(2),
    size: i % 3 === 0 ? 6 : 4,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none opacity-70" aria-hidden="true">
      {/* Connection lines (SVG) */}
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        {positions.map((p, i) => {
          const next = positions[(i + 4) % positions.length];
          return (
            <line
              key={`line-${i}`}
              x1={`${p.left}%`}
              y1={`${p.top}%`}
              x2={`${next.left}%`}
              y2={`${next.top}%`}
              stroke="rgba(255,6,43,0.12)"
              strokeWidth="1"
              strokeDasharray="4 6"
              style={{ animation: `dataLine ${p.dur}s linear infinite`, animationDelay: `${p.delay}s` }}
            />
          );
        })}
      </svg>

      {/* Pulsing data nodes */}
      {positions.map((p, i) => (
        <span
          key={`node-${i}`}
          className="absolute block rounded-full bg-[#ff062b] shadow-[0_0_12px_rgba(255,6,43,0.8)]"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            animation: `dataNodePulse ${p.dur}s ease-in-out infinite`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      <style>{`
        @keyframes dataNodePulse {
          0%, 100% { opacity: 0.2; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.4); }
        }
        @keyframes dataLine {
          0% { stroke-dashoffset: 0; opacity: 0.1; }
          50% { opacity: 0.35; }
          100% { stroke-dashoffset: -20; opacity: 0.1; }
        }
      `}</style>
    </div>
  );
}
