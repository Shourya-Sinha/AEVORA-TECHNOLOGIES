"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Rotating 3D wireframe globe with a lat/long grid, latitude bands,
 * crimson equatorial glow, orbiting satellites and drifting particles.
 * Mouse-parallax tilt for depth. Pure CSS 3D — no external deps.
 */
export default function Globe3D({ size = 260 }: { size?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 14, y: -18 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      setTilt({ x: 10 + ny * -30, y: -18 + nx * 40 });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Latitude rings at 8 angles, longitude lines at 12 angles.
  const latLines = Array.from({ length: 6 });
  const lonLines = Array.from({ length: 12 });
  const satellites = Array.from({ length: 4 });

  return (
    <div
      ref={ref}
      className="relative mx-auto"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {/* Outer glow shell */}
      <div
        className="absolute inset-0 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(237,16,44,0.28) 0%, rgba(237,16,44,0.05) 45%, transparent 70%)",
        }}
      />

      {/* 3D sphere container */}
      <div
        className="relative h-full w-full"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: "transform 0.4s ease-out",
          animation: "globeSpin 36s linear infinite",
        }}
      >
        {/* Core orb */}
        <div
          className="absolute left-1/2 top-1/2 h-[82%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#ED102C]/40 bg-[#ED102C]/[0.04] shadow-[inset_0_0_50px_rgba(237,16,44,0.15),0_0_60px_-20px_rgba(237,16,44,0.5)]"
        />

        {/* Equatorial crimson ring */}
        <div
          className="absolute left-1/2 top-1/2 h-[82%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#ED102C]/70"
          style={{ transform: "rotateX(90deg) translateZ(0)", boxShadow: "0 0 18px 0 rgba(237,16,44,0.6)" }}
        />

        {/* Longitude lines */}
        {lonLines.map((_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          return (
            <div
              key={`lon-${i}`}
              className="absolute left-1/2 top-1/2 h-[82%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/12"
              style={{ transform: `rotateY(${i * 30}deg)` }}
            />
          );
        })}

        {/* Latitude bands */}
        {latLines.map((_, i) => {
          const r = 70 + i * 12;
          return (
            <div
              key={`lat-${i}`}
              className="absolute left-1/2 top-1/2 rounded-full border border-white/10"
              style={{
                width: `${r * 2}%`,
                height: `${r * 2}%`,
                transform: `translate(-50%, -50%) rotateX(90deg) translateZ(${(i - 2.5) * 10}px)`,
              }}
            />
          );
        })}

        {/* Node points (latitude/longitude intersection dots) */}
        {satellites.map((_, i) => {
          const a = (i * 90 + 35) * Math.PI / 180;
          const z = Math.sin(a) * 40;
          const x = Math.cos(a) * 40;
          return (
            <span
              key={`pt-${i}`}
              className="absolute block h-2 w-2 rounded-full bg-[#ED102C] shadow-[0_0_10px_#ED102C]"
              style={{
                left: "calc(50% + " + x + "%)",
                top: "50%",
                transform: `translate(-50%,-50%) translateZ(${z}px)`,
              }}
            />
          );
        })}
      </div>

      {/* Orbiting satellite rings (outside sphere) */}
      <div className="pointer-events-none absolute inset-0">
        {satellites.map((_, i) => (
          <div
            key={`orb-${i}`}
            className="absolute inset-0 rounded-full"
            style={{
              border: "1px dashed rgba(237,16,44,0.35)",
              borderRadius: "50%",
              animation: `satOrbit ${18 + i * 6}s linear infinite`,
              transformStyle: "preserve-3d",
              transform: `rotateX(${50 + i * 15}deg) rotateZ(${i * 25}deg)`,
            }}
          >
            <span
              className="absolute block h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_10px_#ffffff]"
              style={{ top: "-1px", left: "50%", transform: "translateX(-50%)" }}
            />
          </div>
        ))}
      </div>

      <style>{`
        @keyframes globeSpin {
          0% { transform: rotateX(${tilt.x}deg) rotateY(0deg); }
          100% { transform: rotateX(${tilt.x}deg) rotateY(360deg); }
        }
        @keyframes satOrbit {
          0% { transform: rotateX(50deg) rotateZ(0deg); }
          100% { transform: rotateX(50deg) rotateZ(360deg); }
        }
      `}</style>
    </div>
  );
}
