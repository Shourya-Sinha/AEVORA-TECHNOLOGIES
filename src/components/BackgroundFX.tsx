"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Full-viewport futuristic background system:
 * - Drifting aurora gradient blobs
 * - Animated flowing horizontal & vertical light streaks
 * - Hex grid texture
 * - Square dot matrix
 * - 3D perspective receding floor grid
 * - Sweeping crimson scanline
 * - Interactive cursor spotlight (radial glow follows pointer)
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
            "radial-gradient(ellipse at 20% 0%, rgba(255,6,43,0.08), transparent 50%), radial-gradient(ellipse at 80% 100%, rgba(120,20,80,0.1), transparent 50%), #050507",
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

      {/* Interactive cursor spotlight */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at ${spot.x}% ${spot.y}%, rgba(255,6,43,0.10), rgba(255,6,43,0.03) 25%, transparent 55%)`,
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
