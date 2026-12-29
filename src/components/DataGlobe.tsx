"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * A data-network globe: a rotating 3D wireframe sphere with pulsing
 * location dots representing data sources across India and the globe,
 * plus animated data-flow arcs connecting the nodes. Mouse-parallax tilt.
 */

// Location nodes (lat/long angles on the sphere, plus a glow radius)
const NODES = [
  { name: "Patna", lat: 25.6, lon: 85.1 },
  { name: "Mumbai", lat: 19.1, lon: 72.9 },
  { name: "Delhi", lat: 28.6, lon: 77.2 },
  { name: "Bangalore", lat: 12.9, lon: 77.6 },
  { name: "Hyderabad", lat: 17.4, lon: 78.5 },
  { name: "Chennai", lat: 13.1, lon: 80.3 },
  { name: "Kolkata", lat: 22.6, lon: 88.4 },
  { name: "Pune", lat: 18.5, lon: 73.9 },
  { name: "Ahmedabad", lat: 23.0, lon: 72.6 },
  { name: "Dubai", lat: 25.3, lon: 55.3 },
  { name: "Singapore", lat: 1.35, lon: 103.8 },
  { name: "Sydney", lat: -33.9, lon: 151.2 },
  { name: "London", lat: 51.5, lon: -0.1 },
  { name: "New York", lat: 40.7, lon: -74.0 },
];

// Map lat/long to 3D position on a sphere
function latLonTo3D(lat: number, lon: number, r: number) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return {
    x: -r * Math.sin(phi) * Math.cos(theta),
    y: r * Math.cos(phi),
    z: r * Math.sin(phi) * Math.sin(theta),
  };
}

export default function DataGlobe({ size = 320 }: { size?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 12, y: -20 });
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      setTilt({ x: 8 + ny * -26, y: -20 + nx * 44 });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Animate which node is "active" (brightest) over time
  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % NODES.length), 900);
    return () => clearInterval(id);
  }, []);

  const R = 100;
  const nodes3D = NODES.map((n) => latLonTo3D(n.lat, n.lon, R));

  // Build data-flow arcs between a handful of nodes
  const arcs = [
    { from: 0, to: 1, delay: 0 },
    { from: 1, to: 4, delay: 1.2 },
    { from: 2, to: 3, delay: 2.4 },
    { from: 3, to: 8, delay: 0.6 },
    { from: 0, to: 6, delay: 1.8 },
    { from: 5, to: 10, delay: 3.0 },
    { from: 4, to: 12, delay: 0.9 },
    { from: 1, to: 11, delay: 2.1 },
  ];

  return (
    <div ref={ref} className="relative mx-auto" style={{ width: size, height: size }} aria-hidden="true">
      {/* Outer glow */}
      <div
        className="absolute inset-0 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,6,43,0.3) 0%, rgba(255,6,43,0.05) 45%, transparent 70%)",
        }}
      />

      {/* 3D sphere */}
      <div
        className="relative h-full w-full"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: "transform 0.4s ease-out",
          animation: "dataGlobeSpin 40s linear infinite",
        }}
      >
        {/* Core orb */}
        <div
          className="absolute left-1/2 top-1/2 h-[82%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#ff062b]/40 bg-[#ff062b]/[0.04] shadow-[inset_0_0_50px_rgba(255,6,43,0.15),0_0_60px_-20px_rgba(255,6,43,0.5)]"
        />

        {/* Lat/long grid */}
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={`lon-${i}`}
            className="absolute left-1/2 top-1/2 h-[82%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/12"
            style={{ transform: `rotateY(${i * 30}deg)` }}
          />
        ))}
        {Array.from({ length: 6 }).map((_, i) => {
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

        {/* Data-flow arcs */}
        {arcs.map((arc, i) => {
          const a = nodes3D[arc.from];
          const b = nodes3D[arc.to];
          const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 - 30, z: (a.z + b.z) / 2 };
          const arcPath = `M ${a.x} ${-a.y} ${-a.z} Q ${mid.x} ${-mid.y} ${-mid.z} ${b.x} ${-b.y} ${-b.z}`;
          return (
            <svg
              key={`arc-${i}`}
              className="absolute left-1/2 top-1/2"
              style={{ width: 200, height: 200, transform: "translate(-50%, -50%)" }}
              viewBox="-100 -100 200 200"
            >
              <path d={arcPath} fill="none" stroke="rgba(255,6,43,0.4)" strokeWidth="1" strokeDasharray="3 4" />
              <circle
                r="3"
                fill="#ff062b"
                style={{
                  filter: "drop-shadow(0 0 4px #ff062b)",
                  animation: `arcFlow 3s linear infinite`,
                  animationDelay: `${arc.delay}s`,
                }}
                cx={0}
                cy={0}
              >
                <animateMotion dur="3s" begin={`${arc.delay}s`} repeatCount="indefinite" path={arcPath} />
              </circle>
            </svg>
          );
        })}

        {/* Location dots */}
        {nodes3D.map((p, i) => {
          const isActive = i === active;
          return (
            <span
              key={`node-${i}`}
              className="absolute block rounded-full"
              style={{
                left: "calc(50% + " + p.x + "px)",
                top: "calc(50% - " + p.y + "px)",
                width: isActive ? 12 : 6,
                height: isActive ? 12 : 6,
                transform: `translate(-50%, -50%) translateZ(${p.z}px)`,
                background: isActive ? "#ff062b" : "rgba(255,6,43,0.7)",
                boxShadow: isActive
                  ? "0 0 14px 2px rgba(255,6,43,0.9)"
                  : "0 0 8px 1px rgba(255,6,43,0.6)",
                transition: "all 0.3s ease",
                zIndex: isActive ? 10 : 1,
              }}
            />
          );
        })}
      </div>

      {/* Location legend (pulsing data markers) */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex flex-wrap justify-center gap-x-3 gap-y-1">
        {NODES.slice(0, 6).map((n, i) => (
          <span
            key={n.name}
            className="flex items-center gap-1 font-mono-code text-[9px] text-zinc-400"
            style={{ animation: `dotPulse 3s ease-in-out infinite`, animationDelay: `${i * 0.3}s` }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff062b] shadow-[0_0_6px_#ff062b]" />
            {n.name}
          </span>
        ))}
      </div>

      <style>{`
        @keyframes dataGlobeSpin {
          0% { transform: rotateX(${tilt.x}deg) rotateY(0deg); }
          100% { transform: rotateX(${tilt.x}deg) rotateY(360deg); }
        }
        @keyframes arcFlow {
          0% { opacity: 0; }
          50% { opacity: 1; }
          100% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
