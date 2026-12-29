import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { content } = await getSiteContent();
  const sp = await searchParams;
  const defaultService = sp?.service || "";

  return (
    <div className="min-h-screen">
      <Navbar brandName={content.brand.name} tagline={content.brand.tagline} />
      <main>
        <PageHero
          crumb="Contact"
          titleStart="Start a"
          titleRed="conversation"
          titleEnd="with our engineers."
          subtitle="All enquiries are stored directly in our backend database and immediately visible inside the Admin Panel."
        />

        <section className="py-16">
          <div className="mx-auto grid max-w-[1260px] gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="font-mono-code mb-2 text-xs uppercase tracking-[0.16em] text-[#ED102C]">Direct Channels</p>
              <h2 className="font-heading text-3xl font-extrabold text-white">Tell us what you&apos;re building.</h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                No sales theatre. You&apos;ll speak directly with a technical lead who can scope architecture, timeline and budget honestly.
              </p>

              <ul className="mt-8 divide-y divide-white/10 text-sm">
                <li className="py-4">
                  <span className="font-mono-code block text-[10px] uppercase tracking-wider text-zinc-500">Email (Enquiries &amp; Support)</span>
                  <a href="mailto:support@anantainfratechsolutions.com" className="text-white hover:text-[#ED102C]">
                    support@anantainfratechsolutions.com
                  </a>
                </li>
                <li className="py-4">
                  <span className="font-mono-code block text-[10px] uppercase tracking-wider text-zinc-500">Mobile &amp; Phone</span>
                  <div className="mt-1 flex flex-wrap gap-4">
                    <a href="tel:+917488348576" className="text-white hover:text-[#ED102C]">
                      +91 7488348576
                    </a>
                    <span className="text-zinc-600">|</span>
                    <a href="tel:06122331998" className="text-white hover:text-[#ED102C]">
                      0612-2331998
                    </a>
                  </div>
                </li>
                <li className="py-4">
                  <span className="font-mono-code block text-[10px] uppercase tracking-wider text-zinc-500">Parent Company Website</span>
                  <a href="https://anantainfratechsolutions.com/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#ED102C]">
                    https://anantainfratechsolutions.com/ ↗
                  </a>
                </li>
                <li className="py-4">
                  <span className="font-mono-code block text-[10px] uppercase tracking-wider text-zinc-500">Location</span>
                  <span className="text-zinc-300">{content.brand.location}</span>
                </li>
              </ul>

              <div className="mt-10">
                <h3 className="font-heading mb-4 text-lg font-bold text-white">Frequently Asked Questions</h3>
                <div className="space-y-3">
                  {content.faqs.map((f) => (
                    <details key={f.id} className="group rounded-xl border border-white/10 bg-[#111116] p-4">
                      <summary className="cursor-pointer list-none font-heading text-sm font-semibold text-white">
                        {f.question}
                      </summary>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-400">{f.answer}</p>
                    </details>
                  ))}
                </div>
              </div>
            </div>

            <ContactForm services={content.services} defaultService={defaultService} />
          </div>
        </section>
      </main>
      <Footer brand={content.brand} />
    </div>
  );
}
