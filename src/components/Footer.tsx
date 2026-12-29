import React from "react";
import Link from "next/link";
import { BrandInfo } from "@/lib/types";

export default function Footer({ brand }: { brand: BrandInfo }) {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-[rgba(237,16,44,0.20)] bg-[#080303] pt-16 pb-8">
      {/* angular red top accent */}
      <div
        className="absolute inset-x-0 -top-px h-px"
        style={{
          background: "linear-gradient(90deg, transparent, #ED102C, transparent)",
          boxShadow: "0 0 12px 1px rgba(237,16,44,0.6)",
        }}
      />
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <img src="/aevora-logo.png" alt="AEVORA Technologies" className="mb-4 h-9 w-auto" />
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              {brand.name} {brand.tagline} — the software, cloud &amp; AI subdivision of{" "}
              <span className="text-zinc-200">{brand.parentCompany}</span>. Engineering mission-critical digital
              systems from Mumbai for ambitious organizations worldwide.
            </p>
          </div>

          <div>
            <h5 className="font-heading mb-4 text-sm font-semibold text-white">Company</h5>
            <div className="flex flex-col gap-2.5 text-sm text-zinc-400">
              <Link href="/" className="hover:text-[#ED102C]">Home</Link>
              <Link href="/about" className="hover:text-[#ED102C]">About Us</Link>
              <Link href="/process" className="hover:text-[#ED102C]">Our Process</Link>
              <Link href="/careers" className="hover:text-[#ED102C]">Careers</Link>
              <Link href="/blog" className="hover:text-[#ED102C]">Insights</Link>
            </div>
          </div>

          <div>
            <h5 className="font-heading mb-4 text-sm font-semibold text-white">Capabilities</h5>
            <div className="flex flex-col gap-2.5 text-sm text-zinc-400">
              <Link href="/services" className="hover:text-[#ED102C]">All 24+ Services</Link>
              <Link href="/solutions" className="hover:text-[#ED102C]">Solutions</Link>
              <Link href="/technologies" className="hover:text-[#ED102C]">Tech Stack</Link>
              <Link href="/industries" className="hover:text-[#ED102C]">Industries</Link>
              <Link href="/pricing" className="hover:text-[#ED102C]">Pricing</Link>
            </div>
          </div>

          <div>
            <h5 className="font-heading mb-4 text-sm font-semibold text-white">Connect</h5>
            <div className="flex flex-col gap-2.5 text-sm text-zinc-400">
              <Link href="/work" className="hover:text-[#ED102C]">Case Studies</Link>
              <Link href="/contact" className="hover:text-[#ED102C]">Start a Project</Link>
              <a href="mailto:support@anantainfratechsolutions.com" className="hover:text-[#ED102C]">
                support@anantainfratechsolutions.com
              </a>
              <a href="tel:+917488348576" className="hover:text-[#ED102C]">Mobile: +91 7488348576</a>
              <a href="tel:06122331998" className="hover:text-[#ED102C]">Phone: 0612-2331998</a>
              <a href="https://anantainfratechsolutions.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#ED102C]">
                {brand.parentCompany} ↗
              </a>
              <span className="text-zinc-500">{brand.location}</span>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs text-zinc-400">
          <span className="font-mono-code text-[10px] uppercase tracking-widest text-[#ED102C]">ISO &amp; Trust Docs</span>
          <Link href="/iso-compliance" className="hover:text-white">ISO Compliance Hub</Link>
          <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
          <Link href="/quality-policy" className="hover:text-white">Quality Policy</Link>
          <Link href="/information-security-policy" className="hover:text-white">Info Security</Link>
          <Link href="/data-security" className="hover:text-white">Data Security</Link>
          <Link href="/data-retention-policy" className="hover:text-white">Data Retention</Link>
          <Link href="/business-continuity" className="hover:text-white">Business Continuity</Link>
          <Link href="/acceptable-use-policy" className="hover:text-white">Acceptable Use</Link>
          <Link href="/supplier-security-policy" className="hover:text-white">Supplier Security</Link>
          <Link href="/code-security" className="hover:text-white">Code Security</Link>
          <Link href="/development-sop" className="hover:text-white">Development SOP</Link>
          <Link href="/internal-audit" className="hover:text-white">Internal Audit</Link>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-500">
          <span>
            © {year} {brand.name} {brand.tagline}. A subdivision of {brand.parentCompany}.
          </span>
          <span>Engineered with precision · Obsidian &amp; Crimson</span>
        </div>
      </div>
    </footer>
  );
}
