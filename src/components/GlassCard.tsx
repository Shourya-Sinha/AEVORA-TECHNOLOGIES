"use client";

import React, { useRef, useState } from "react";
import Illustration, { IllustrationKind } from "@/components/Illustration";

/**
 * Angular AEVORA design-system card. Sharp clipped corner (architectural,
 * inspired by the logo's geometric A), red corner accents, an illuminated
 * red edge on hover, mouse-follow radial glow, and an optional illustrative
 * backdrop. Keeps the 3D tilt depth of the previous glass card.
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

  const clipPath = "polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)";

  return (
    <div
      ref={ref}
      className={`a-panel ${glow ? "card-glow" : ""} ${className}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        clipPath,
        WebkitClipPath: clipPath,
        background:
          `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(237,16,44,0.13), transparent 55%), ` +
          "linear-gradient(155deg, rgba(25,9,9,0.82), rgba(8,3,3,0.92))",
      }}
    >
      {/* Red illuminated top edge */}
      <span
        className="a-edge"
        style={{
          top: 0,
          opacity: glow ? 0.8 : 0.4,
        }}
      />
      {/* Corner accents */}
      <span className="a-corner tl" />
      <span className="a-corner tr" />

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
      <div className="tilt-inner relative z-10 h-full p-5">{children}</div>
    </div>
  );
}
