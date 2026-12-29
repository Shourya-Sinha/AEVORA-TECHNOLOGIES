"use client";

import React, { useRef, useMemo, Suspense, lazy } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Edges } from "@react-three/drei";
import * as THREE from "three";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const HeroScene = lazy(() => import("@/components/HeroSceneFull"));

type Vec = [number, number, number];

function mid(a: Vec, b: Vec): Vec {
  return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
}
function rotZ(a: Vec, b: Vec): number {
  return Math.atan2(b[1] - a[1], b[0] - a[0]);
}

/** Full-viewport cinematic hero: 3D environment behind, huge typography overlaid. */
export default function HeroExperience({
  badge,
  titleStart,
  titleHighlight,
  titleEnd,
  subtitle,
  primaryCta,
  secondaryCta,
  points,
}: {
  badge: string;
  titleStart: string;
  titleHighlight: string;
  titleEnd: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  points: string[];
}) {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-24">
      {/* Full-screen 3D environment */}
      <div className="absolute inset-0 -z-0">
        <Suspense
          fallback={
            <div className="flex h-full w-full items-center justify-center">
              <span className="font-mono-code text-xs uppercase tracking-[0.3em] text-[#807777]">
                Loading environment
              </span>
            </div>
          }
        >
          <HeroScene />
        </Suspense>
      </div>

      {/* Vignette + bottom gradient for text legibility */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(8,3,3,0.55) 0%, rgba(8,3,3,0) 35%, rgba(8,3,3,0) 55%, rgba(8,3,3,0.92) 100%)",
        }}
      />

      {/* Integrated typography */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6">
        <div className="mb-5 flex items-center gap-3">
          <span className="index-rail text-[#FF3048]">/ 00 — ENGINE</span>
          <span className="arch-line" />
        </div>

        <p className="index-rail mb-4 text-[#B9B0B0]">{badge}</p>

        <h1 className="type-display max-w-5xl">
          <span className="mask-line"><span>{titleStart}</span></span>
          <span className="mask-line text-red">{titleHighlight}</span>
          <span className="mask-line">{titleEnd}</span>
        </h1>

        <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#B9B0B0] sm:text-base">
          {subtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link href="/services" className="magnetic a-btn text-sm">
            {primaryCta} <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/contact" className="magnetic inline-flex items-center gap-2 border-b border-[rgba(237,16,44,0.4)] pb-1 text-sm font-semibold text-white transition hover:border-[#ED102C]">
            {secondaryCta} <ArrowUpRight className="h-4 w-4 text-[#FF3048]" />
          </Link>
        </div>

        {/* Stat strip integrated into the scene */}
        <div className="mt-12 flex flex-wrap items-end justify-between gap-6 border-t border-white/10 pt-5">
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {points.map((pt, i) => (
              <li key={i} className="flex items-center gap-2 text-xs text-[#B9B0B0]">
                <span className="h-1.5 w-1.5 bg-[#ED102C] shadow-[0_0_8px_#ED102C]" />
                {pt}
              </li>
            ))}
          </ul>
          <span className="index-rail hidden text-[#807777] sm:block">Scroll ↓</span>
        </div>
      </div>
    </section>
  );
}
