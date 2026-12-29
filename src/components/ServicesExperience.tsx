"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServiceItem } from "@/lib/types";

/**
 * Interactive typography-driven services experience. A large selectable
 * index of services on the left; selecting one transforms the detail
 * environment on the right with red architectural highlighting. No cards.
 */
export default function ServicesExperience({
  services,
  total,
}: {
  services: ServiceItem[];
  total: number;
}) {
  const [active, setActive] = useState(services[0]);
  const index = services.findIndex((s) => s.id === active.id);

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-[1320px] px-6">
        {/* Heading */}
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="index-rail block text-[#FF3048]">/ 01 — CAPABILITIES</span>
            <h2 className="type-display mt-3 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">
              One index of <span className="type-red">{total}+</span> engineering
              capabilities
            </h2>
          </div>
          <Link
            href="/services"
            className="magnetic inline-flex items-center gap-2 border-b border-[rgba(237,16,44,0.4)] pb-1 text-sm font-semibold text-white transition hover:border-[#ED102C]"
          >
            Full services index <ArrowUpRight className="h-4 w-4 text-[#FF3048]" />
          </Link>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Selectable index */}
          <div className="relative">
            <span className="index-rail text-[#807777]">Select to transform</span>
            <ul className="mt-4 divide-y divide-white/8">
              {services.map((s, i) => {
                const isActive = s.id === active.id;
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActive(s)}
                      onClick={() => setActive(s)}
                      className={`group flex w-full items-center gap-5 py-4 text-left transition-colors ${
                        isActive ? "text-white" : "text-[#807777] hover:text-[#B9B0B0]"
                      }`}
                    >
                      <span
                        className={`font-mono-code text-xs transition-colors ${
                          isActive ? "text-[#ED102C]" : "text-[#5a5050]"
                        }`}
                      >
                        {s.number}
                      </span>
                      <span
                        className={`font-heading text-lg font-bold tracking-tight transition-all sm:text-2xl ${
                          isActive ? "translate-x-1 text-white" : ""
                        }`}
                      >
                        {s.title}
                      </span>
                      <ArrowUpRight
                        className={`ml-auto h-5 w-5 shrink-0 transition-all ${
                          isActive ? "translate-x-0 text-[#ED102C]" : "-translate-x-2 text-transparent"
                        }`}
                      />
                      {isActive && <span className="arch-line absolute left-0 top-1/2 h-px w-full" style={{ opacity: 0.5 }} />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Detail environment — transforms on selection */}
          <div className="relative">
            <div
              key={active.id}
              className="relative min-h-[360px] border-l-2 border-[#ED102C] pl-7"
              style={{ animation: "floatSlow 6s ease-in-out infinite" }}
            >
              {/* architectural corner marks */}
              <span className="a-corner tl" />
              <span className="a-corner br" />

              <div className="mb-4 flex items-center gap-3">
                <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#ED102C]">
                  {active.category}
                </span>
                <span className="index-rail text-[#807777]">
                  {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </span>
              </div>

              <h3 className="type-display text-3xl sm:text-4xl">{active.title}</h3>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#B9B0B0]">
                {active.description}
              </p>

              <div className="mt-6">
                <span className="index-rail block text-[#807777]">Deliverables</span>
                <ul className="mt-3 flex flex-wrap gap-2.5">
                  {active.features.map((f) => (
                    <li
                      key={f}
                      className="border border-[rgba(237,16,44,0.25)] bg-[#ED102C]/5 px-3 py-1.5 font-mono-code text-[11px] text-[#B9B0B0]"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-white/10 pt-5">
                <span className="font-heading text-xl font-bold text-white">{active.price}</span>
                <Link
                  href={`/contact?service=${encodeURIComponent(active.title)}`}
                  className="magnetic inline-flex items-center gap-2 border-b border-[rgba(237,16,44,0.4)] pb-1 text-sm font-semibold text-[#FF3048] transition hover:border-[#ED102C]"
                >
                  Enquire <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
