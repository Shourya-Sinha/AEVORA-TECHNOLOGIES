import React from "react";
import Link from "next/link";
import { BrandInfo } from "@/lib/types";

export default function Footer({ brand }: { brand: BrandInfo }) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 bg-[#09090c] pt-16 pb-8">
      <div className="mx-auto max-w-[1260px] px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <img src="/aevora-logo.png" alt="AEVORA Technologies" className="mb-4 h-9 w-auto rounded-md" />
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              {brand.name} {brand.tagline} — the software, cloud &amp; AI subdivision of{" "}
              <span className="text-zinc-200">{brand.parentCompany}</span>. Engineered with React, Next.js, TypeScript,
              and MongoDB.
            </p>
          </div>

          <div>
            <h5 className="font-heading mb-4 text-sm font-semibold text-white">Company</h5>
            <div className="flex flex-col gap-2.5 text-sm text-zinc-400">
              <Link href="/" className="hover:text-[#ff062b]">Home</Link>
              <Link href="/about" className="hover:text-[#ff062b]">About Us</Link>
              <Link href="/work" className="hover:text-[#ff062b]">Case Studies</Link>
              <Link href="/careers" className="hover:text-[#ff062b]">Careers</Link>
              <Link href="/blog" className="hover:text-[#ff062b]">Insights</Link>
            </div>
          </div>

          <div>
            <h5 className="font-heading mb-4 text-sm font-semibold text-white">Capabilities</h5>
            <div className="flex flex-col gap-2.5 text-sm text-zinc-400">
              <Link href="/services" className="hover:text-[#ff062b]">All 24+ Services</Link>
              <Link href="/industries" className="hover:text-[#ff062b]">Industries</Link>
              <Link href="/contact" className="hover:text-[#ff062b]">Start a Project</Link>
              <Link href="/admin" className="text-[#ff2a4a] hover:underline">Admin Panel (CMS)</Link>
            </div>
          </div>

          <div>
            <h5 className="font-heading mb-4 text-sm font-semibold text-white">Connect</h5>
            <div className="flex flex-col gap-2.5 text-sm text-zinc-400">
              <a href={`mailto:${brand.email}`} className="hover:text-[#ff062b]">{brand.email}</a>
              <a href={brand.parentUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#ff062b]">
                {brand.parentCompany} ↗
              </a>
              <span className="text-zinc-500">{brand.location}</span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-500">
          <span>
            © {year} {brand.name} {brand.tagline}. A subdivision of {brand.parentCompany}.
          </span>
          <span>Next.js · React · TypeScript · MongoDB</span>
        </div>
      </div>
    </footer>
  );
}
