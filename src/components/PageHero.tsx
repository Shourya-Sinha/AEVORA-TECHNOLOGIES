import React from "react";
import Link from "next/link";

export default function PageHero({
  crumb,
  titleStart,
  titleRed,
  titleEnd = "",
  subtitle,
}: {
  crumb: string;
  titleStart: string;
  titleRed: string;
  titleEnd?: string;
  subtitle: string;
}) {
  return (
    <section className="relative border-b border-white/10 pt-36 pb-16">
      {/* Holographic glow behind title */}
      <div
        className="pointer-events-none absolute inset-x-0 top-24 -z-10 h-48"
        style={{
          background:
            "radial-gradient(ellipse 60% 100% at 30% 50%, rgba(237,16,44,0.16), transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-[1260px] px-6">
        {/* Animated breadcrumb chip */}
        <div
          className="eyebrow-chip mb-5 inline-flex items-center gap-2 px-3.5 py-1.5 text-xs text-zinc-400"
          style={{ clipPath: "polygon(0 0, 100% 0, calc(100% - 10px) 100%, 0 100%)" }}
        >
          <Link href="/" className="flex items-center gap-1.5 hover:text-[#ED102C]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ED102C] shadow-[0_0_8px_#ED102C]" />
            Home
          </Link>
          <span className="text-zinc-600">/</span>
          <span className="text-zinc-200">{crumb}</span>
          <span className="ml-1 h-1.5 w-1.5 rounded-full bg-green-400 shadow-[0_0_8px_green-400]" />
        </div>

        <h1 className="font-heading max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
          {titleStart} <span className="hero-glow-text text-[#ED102C]">{titleRed}</span> {titleEnd}
        </h1>

        {/* Angular glowing underline accent */}
        <div
          className="mt-5 w-24 overflow-hidden"
          style={{ clipPath: "polygon(0 0, 100% 0, calc(100% - 10px) 100%, 0 100%)" }}
        >
          <div
            className="h-[2px] w-full bg-gradient-to-r from-[#ED102C] via-[#FF3048] to-white"
            style={{ animation: "flowH 4s linear infinite" }}
          />
        </div>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">{subtitle}</p>
      </div>
    </section>
  );
}
