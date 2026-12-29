"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/solutions", label: "Solutions" },
  { href: "/technologies", label: "Tech Stack" },
  { href: "/work", label: "Work" },
  { href: "/industries", label: "Industries" },
  { href: "/pricing", label: "Pricing" },
  { href: "/careers", label: "Careers" },
  { href: "/blog", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar({ brandName = "AEVORA", tagline = "Technologies" }: { brandName?: string; tagline?: string }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#080303]/88 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3">
          <img src="/aevora-logo.png" alt="AEVORA Technologies" className="h-9 w-auto rounded-md" />
          <div className="flex flex-col leading-none">
            <span className="font-heading text-lg font-extrabold tracking-[0.08em] text-white">
              {brandName}
              <span className="text-[#ED102C]">.</span>
            </span>
            <span className="font-mono-code mt-0.5 text-[10px] uppercase tracking-[0.22em] text-zinc-400">
              {tagline}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-4 xl:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-[13px] font-medium transition-colors ${
                  active ? "text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute -bottom-1.5 left-0 h-[2px] w-2/3 bg-[#ED102C] shadow-[0_0_8px_#ED102C]"
                    style={{ clipPath: "polygon(0 0, 100% 0, calc(100% - 8px) 100%, 0 100%)" }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact" className="a-btn hidden text-xs sm:inline-flex">
            Start a Project
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white xl:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="max-h-[80vh] overflow-y-auto border-b border-white/10 bg-[#080303]/98 px-6 pb-6 pt-2 backdrop-blur-xl xl:hidden">
          <div className="flex flex-col divide-y divide-white/5">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`py-3 text-sm font-medium ${pathname === item.href ? "text-[#ED102C]" : "text-zinc-300"}`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="a-btn mt-4 w-full justify-center text-sm"
            >
              Start a Project
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
