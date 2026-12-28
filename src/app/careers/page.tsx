import React from "react";
import Link from "next/link";
import { MapPin, Briefcase } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function CareersPage() {
  const { content } = await getSiteContent();
  return (
    <div className="min-h-screen">
      <Navbar brandName={content.brand.name} tagline={content.brand.tagline} />
      <main>
        <PageHero
          crumb="Careers"
          titleStart="Build the systems"
          titleRed="that matter."
          subtitle="Join AEVORA Technologies — backed by Ananta Infratech Solutions — and work on modern React, Next.js, Mobile, Cloud and AI products."
        />
        <section className="py-16">
          <div className="mx-auto max-w-[1000px] space-y-4 px-6">
            {content.careers.map((job) => (
              <article
                key={job.id}
                className="card-glass flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="font-mono-code rounded-full border border-[#ff062b]/35 bg-[#ff062b]/10 px-3 py-0.5 text-[10px] uppercase text-[#ff4764]">
                    {job.department}
                  </span>
                  <h3 className="font-heading mt-2.5 text-xl font-bold text-white">{job.title}</h3>
                  <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">{job.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-4 text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#ff062b]" /> {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="h-3.5 w-3.5 text-[#ff062b]" /> {job.type}
                    </span>
                  </div>
                </div>
                <Link
                  href={`/contact?service=${encodeURIComponent("Career Application: " + job.title)}`}
                  className="btn-crimson shrink-0 rounded-full px-6 py-2.5 text-center text-xs font-semibold"
                >
                  Apply Now
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer brand={content.brand} />
    </div>
  );
}
