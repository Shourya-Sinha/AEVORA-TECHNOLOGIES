import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandInfo } from "@/lib/types";

export default function Footer({ brand }: { brand: BrandInfo }) {
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand"><Link href="/" className="brand-lockup"><img src="/aevora-mark.png" alt="" /><span><strong>{brand.name}<i>.</i></strong><small>{brand.tagline}</small></span></Link>
        <p>Engineering digital systems with clarity, care and a long-term point of view.</p>
        <a href={`mailto:${brand.email}`} className="footer-email">{brand.email} <ArrowUpRight size={15} /></a>
      </div>
      <div className="footer-column"><span>EXPLORE</span><Link href="/about">About AEVORA</Link><Link href="/services">Our services</Link><Link href="/industries">Industries</Link><Link href="/work">Selected work</Link></div>
      <div className="footer-column"><span>RESOURCES</span><Link href="/blog">Insights</Link><Link href="/careers">Careers</Link><Link href="/pricing">Pricing</Link><Link href="/contact">Contact</Link></div>
      <div className="footer-column"><span>TRUST & POLICY</span><Link href="/iso-compliance">ISO compliance</Link><Link href="/privacy-policy">Privacy policy</Link><Link href="/data-security">Data security</Link><Link href="/information-security-policy">Security policy</Link></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} {brand.name} {brand.tagline}. All rights reserved.</span><span>A DIVISION OF <b>{brand.parentCompany.toUpperCase()}</b></span><span>{brand.location}</span></div>
  </footer>;
}
