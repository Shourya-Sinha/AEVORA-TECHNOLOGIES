import React from "react";
import Link from "next/link";
import { BrandInfo } from "@/lib/types";

export default function Footer({ brand }: { brand: BrandInfo }) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 bg-[#09090c] pt-16 pb-8">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <img src="/aevora-logo.png" alt="AEVORA Technologies" className="mb-4 h-9 w-auto rounded-md" />
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              {brand.name} {brand.tagline} — the software, cloud &amp; AI subdivision of{" "}
              <span className="text-zinc-200">{brand.parentCompany}</span>. Engineering mission-critical digital
              systems from Mumbai for ambitious organizations worldwide.
            </p>
          </div>

          <div>
            <h5 className="font-heading mb-4 text-sm font-semibold text-white">Company</h5>
            <div className="flex flex-col gap-2.5 text-sm text-zinc-400">
              <Link href="/" className="hover:text-[#ff062b]">Home</Link>
              <Link href="/about" className="hover:text-[#ff062b]">About Us</Link>
              <Link href="/process" className="hover:text-[#ff062b]">Our Process</Link>
              <Link href="/careers" className="hover:text-[#ff062b]">Careers</Link>
              <Link href="/blog" className="hover:text-[#ff062b]">Insights</Link>
            </div>
          </div>

          <div>
            <h5 className="font-heading mb-4 text-sm font-semibold text-white">Capabilities</h5>
            <div className="flex flex-col gap-2.5 text-sm text-zinc-400">
              <Link href="/services" className="hover:text-[#ff062b]">All 24+ Services</Link>
              <Link href="/solutions" className="hover:text-[#ff062b]">Solutions</Link>
              <Link href="/technologies" className="hover:text-[#ff062b]">Tech Stack</Link>
              <Link href="/industries" className="hover:text-[#ff062b]">Industries</Link>
              <Link href="/pricing" className="hover:text-[#ff062b]">Pricing</Link>
            </div>
          </div>

          <div>
            <h5 className="font-heading mb-4 text-sm font-semibold text-white">Connect</h5>
            <div className="flex flex-col gap-2.5 text-sm text-zinc-400">
              <Link href="/work" className="hover:text-[#ff062b]">Case Studies</Link>
              <Link href="/contact" className="hover:text-[#ff062b]">Start a Project</Link>
              <a href="mailto:support@anantainfratechsolutions.com" className="hover:text-[#ff062b]">
                support@anantainfratechsolutions.com
              </a>
              <a href="tel:+917488348576" className="hover:text-[#ff062b]">Mobile: +91 7488348576</a>
              <a href="tel:06122331998" className="hover:text-[#ff062b]">Phone: 0612-2331998</a>
              <a href="https://anantainfratechsolutions.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff062b]">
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
          <span>Engineered with precision · Obsidian &amp; Crimson</span>
        </div>
      </div>
    </footer>
  );
}
