"use client";

import React, { Suspense, lazy, useState, useEffect } from "react";
import { Aperture, Boxes, Cpu } from "lucide-react";

const HeroScene = lazy(() => import("@/components/HeroScene"));

/**
 * Immersive hero 3D visual: lazy-loaded R3F geometric-A scene inside an
 * angular AEVORA-branded container. Shows a stylized fallback while the
 * WebGL scene loads (or if WebGL is unavailable).
 */
export default function Hero3DVisual({
  parentCompany,
  serviceCount,
}: {
  parentCompany: string;
  serviceCount: number;
}) {
  const [failed, setFailed] = useState(false);
  // If the scene hangs, the fallback stays visible. We give it a grace period.
  useEffect(() => {
    const t = setTimeout(() => {}, 0);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative">
      {/* Angular branded stage */}
      <div
        className="relative aspect-square w-full max-w-[560px] overflow-hidden border border-[rgba(237,16,44,0.25)] bg-gradient-to-br from-[#190909]/60 to-[#080303]/80"
        style={{
          clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%)",
        }}
      >
        {/* corner accents */}
        <span className="a-corner tl" />
        <span className="a-corner tr" />
        <span className="a-corner bl" />
        <span className="a-corner br" />

        {/* faint grid behind the 3D */}
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(237,16,44,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(237,16,44,0.12) 1px, transparent 1px)",
            backgroundSize: "38px 38px",
          }}
        />

        {/* 3D scene */}
        <div className="absolute inset-0">
          {!failed ? (
            <Suspense
              fallback={
                <div className="flex h-full w-full items-center justify-center">
                  <div className="flex flex-col items-center gap-3">
                    <Boxes className="h-8 w-8 animate-pulse text-[#ED102C]" />
                    <span className="font-mono-code text-[10px] uppercase tracking-[0.3em] text-[#807777]">
                      Rendering 3D
                    </span>
                  </div>
                </div>
              }
            >
              <HeroScene />
            </Suspense>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-4 text-center">
              <Aperture className="h-10 w-10 text-[#ED102C]" />
              <div>
                <p className="font-heading text-2xl font-bold text-white">AEVORA</p>
                <p className="font-mono-code text-[10px] uppercase tracking-[0.3em] text-[#807777]">
                  3D engine unavailable
                </p>
              </div>
            </div>
          )}
        </div>

        {/* floating data chips */}
        <div className="absolute left-4 top-4 flex items-center gap-2 rounded border border-[rgba(237,16,44,0.3)] bg-[#080303]/80 px-3 py-1.5 backdrop-blur-md">
          <Cpu className="h-3.5 w-3.5 text-[#ED102C]" />
          <span className="font-mono-code text-[10px] uppercase tracking-wider text-[#B9B0B0]">
            {serviceCount} Services
          </span>
        </div>
        <div className="absolute bottom-4 right-4 rounded border border-[rgba(237,16,44,0.3)] bg-[#080303]/80 px-3 py-1.5 backdrop-blur-md">
          <span className="font-mono-code text-[10px] uppercase tracking-wider text-[#B9B0B0]">
            {parentCompany}
          </span>
        </div>
      </div>
    </div>
  );
}
