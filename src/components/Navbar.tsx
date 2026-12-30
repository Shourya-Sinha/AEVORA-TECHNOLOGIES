"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV = [
  { href: "/about", label: "About" }, { href: "/services", label: "Services" },
  { href: "/solutions", label: "Solutions" }, { href: "/technologies", label: "Technology" },
  { href: "/work", label: "Work" }, { href: "/industries", label: "Industries" },
  { href: "/careers", label: "Careers" },
];

export default function Navbar({ brandName = "AEVORA", tagline = "Technologies" }: { brandName?: string; tagline?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update(); window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => { setOpen(false); }, [pathname]);

  return <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
    <div className="nav-inner">
      <Link href="/" className="brand-lockup" aria-label={`${brandName} home`}>
        <img src="/aevora-mark.png" alt="" /><span><strong>{brandName}<i>.</i></strong><small>{tagline}</small></span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {NAV.map(item => <Link key={item.href} href={item.href} className={pathname === item.href ? "active" : ""}>{item.label}</Link>)}
      </nav>
      <div className="nav-actions"><Link href="/contact" className="nav-cta">Let's talk <ArrowUpRight size={15} /></Link>
        <button className="menu-toggle" onClick={() => setOpen(v => !v)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </div>
    </div>
    {open && <nav className="mobile-nav" aria-label="Mobile navigation">{NAV.map(item => <Link key={item.href} href={item.href}>{item.label}<ArrowUpRight size={15} /></Link>)}<Link href="/contact">Contact <ArrowUpRight size={15} /></Link></nav>}
  </header>;
}
