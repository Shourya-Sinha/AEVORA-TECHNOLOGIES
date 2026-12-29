"use client";

import React, { useRef, useState } from "react";
import Illustration, { IllustrationKind } from "@/components/Illustration";

/**
 * A modern 3D glassmorphism card with pointer-driven tilt depth and an
 * optional illustrative SVG. Content sits on a floating inner layer
 * (translateZ) so it visually lifts above the glass surface.
 */
export default function GlassCard({
  children,
  illustration,
  className = "",
  illustrationSize = 110,
  glow = false,
}: {
  children: React.ReactNode;
  illustration?: IllustrationKind;
  className?: string;
  illustrationSize?: number;
  glow?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({
      rx: (0.5 - py) * 12,
      ry: (px - 0.5) * 16,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const onLeave = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const base = glow ? "card-glow" : "card-glass tilt-glass";

  return (
    <div
      ref={ref}
      className={`${base} ${className}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        background:
          `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,6,43,0.10), transparent 55%), ` +
          (glow
            ? "linear-gradient(155deg, rgba(34,34,46,0.6), rgba(12,12,18,0.82))"
            : "linear-gradient(155deg, rgba(40,40,52,0.55), rgba(14,14,20,0.78) 50%, rgba(20,20,28,0.65))"),
      }}
    >
      {/* Illustrative glow backdrop */}
      {illustration && (
        <div className="glass-illustration right-0 top-0 h-full w-1/2 opacity-60">
          <div
            className="flex h-full w-full items-start justify-end p-3"
            style={{ animation: "floatSlow 7s ease-in-out infinite" }}
          >
            <Illustration kind={illustration} size={illustrationSize} />
          </div>
        </div>
      )}
      {/* Floating content layer */}
      <div className="tilt-inner relative z-10 h-full">{children}</div>
    </div>
  );
}
