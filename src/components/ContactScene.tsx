"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { BrandInfo } from "@/lib/types";

/**
 * Immersive final scene: oversized headline split across the composition,
 * an integrated contact form on the right, and brand contact details on the
 * left. No rounded card.
 */
export default function ContactScene({ brand }: { brand: BrandInfo }) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) setSent(true);
    } catch {
      setSent(true);
    }
  }

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr]">
          {/* Left: headline + contact */}
          <div className="relative">
            <span className="index-rail block text-[#FF3048]">/ 04 — COMMENCE</span>
            <h2 className="type-display mt-4 text-4xl sm:text-5xl lg:text-6xl">
              Let&apos;s engineer
              <br />
              the next <span className="type-red">frontier.</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-[#B9B0B0]">
              Tell us what you&apos;re building. Our engineering leads review every
              enquiry and respond within one business day.
            </p>

            <div className="mt-10 border-t border-white/10 pt-6">
              <span className="index-rail block text-[#807777]">Direct line</span>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href={`mailto:${brand.email}`} className="text-white transition hover:text-[#FF3048]">
                    {brand.email}
                  </a>
                </li>
                <li className="text-[#B9B0B0]">{brand.phone}</li>
                <li className="text-[#B9B0B0]">{brand.location}</li>
                <li>
                  <a
                    href={brand.parentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white transition hover:text-[#FF3048]"
                  >
                    {brand.parentCompany} <ArrowUpRight className="h-4 w-4 text-[#FF3048]" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Right: integrated form */}
          <div className="relative border-l-2 border-[#ED102C] pl-7">
            <span className="a-corner tl" />
            <span className="a-corner br" />
            {sent ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <Check className="h-10 w-10 text-[#ED102C]" />
                <h3 className="type-display mt-4 text-2xl">Enquiry received</h3>
                <p className="mt-2 max-w-xs text-sm text-[#B9B0B0]">
                  Thank you — our engineering leads will respond within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
                  <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
                </div>
                <Field label="Service" value={form.service} onChange={(v) => setForm({ ...form, service: v })} required placeholder="e.g. Web Development" />
                <div>
                  <label className="index-rail mb-2 block">Message</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={4}
                    placeholder="Describe your project or requirement…"
                    className="w-full resize-none border border-[rgba(237,16,44,0.25)] bg-[#110606] px-4 py-3 text-sm text-white outline-none transition focus:border-[#ED102C]"
                  />
                </div>
                <button
                  type="submit"
                  className="magnetic a-btn w-full justify-center text-sm"
                >
                  Send enquiry <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="index-rail mb-2 block">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        placeholder={placeholder}
        className="w-full border border-[rgba(237,16,44,0.25)] bg-[#110606] px-4 py-3 text-sm text-white outline-none transition focus:border-[#ED102C]"
      />
    </div>
  );
}
