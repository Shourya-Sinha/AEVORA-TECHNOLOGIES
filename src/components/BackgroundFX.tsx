"use client";

import React, { useEffect, useRef } from "react";

export default function BackgroundFX() {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!spotRef.current) return;
      spotRef.current.style.transform = `translate(${e.clientX - 280}px, ${e.clientY - 280}px)`;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050507]" aria-hidden="true">
      {/* Ambient crimson corner glows matching AEVORA logo */}
      <div className="absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full bg-[#b8001d]/30 blur-[120px] animate-pulse-slow" />
      <div className="absolute -bottom-44 -right-40 h-[600px] w-[600px] rounded-full bg-[#ff062b]/22 blur-[130px] animate-pulse-slow" />
      <div className="absolute left-1/2 top-1/3 h-[340px] w-[340px] -translate-x-1/2 rounded-full bg-[#8f0016]/20 blur-[110px]" />

      {/* Full-background light glowing horizontal & vertical grid lines */}
      <div className="glow-lines-bg absolute inset-0" />

      {/* Full-background animated SQUARE DOT matrix */}
      <div className="square-dots-bg absolute inset-0" />

      {/* 3D Perspective receding floor grid */}
      <div className="perspective-floor">
        <div className="perspective-grid-plane" />
      </div>

      {/* Subtle sweeping crimson scanline */}
      <div className="scanline-beam" />

      {/* Interactive mouse spotlight */}
      <div
        ref={spotRef}
        className="fixed left-0 top-0 h-[560px] w-[560px] rounded-full opacity-40 transition-transform duration-300 ease-out"
        style={{
          background: "radial-gradient(circle, rgba(255,6,43,0.16) 0%, rgba(255,6,43,0.03) 45%, transparent 70%)",
        }}
      />
    </div>
  );
}
