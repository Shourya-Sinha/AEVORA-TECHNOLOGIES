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
    <section className="border-b border-white/10 pt-36 pb-16">
      <div className="mx-auto max-w-[1260px] px-6">
        <div className="font-mono-code mb-4 inline-flex items-center gap-2 text-xs text-zinc-400">
          <Link href="/" className="hover:text-[#ff062b]">Home</Link>
          <span>/</span>
          <span className="text-zinc-200">{crumb}</span>
        </div>
        <h1 className="font-heading max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
          {titleStart} <span className="text-[#ff062b]">{titleRed}</span> {titleEnd}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">{subtitle}</p>
      </div>
    </section>
  );
}
