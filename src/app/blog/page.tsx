import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import GlassCard from "@/components/GlassCard";
import { getSiteContent } from "@/lib/db";

const POST_ILLUST = ["software", "ai", "cloud", "database"] as const;

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const { content } = await getSiteContent();
  return (
    <div className="min-h-screen">
      <Navbar brandName={content.brand.name} tagline={content.brand.tagline} />
      <main>
        <PageHero
          crumb="Insights"
          titleStart="Engineering"
          titleRed="perspectives"
          titleEnd="& field notes."
          subtitle="Practical articles on software architecture, enterprise ERPs, AI automation, cloud cost control and disciplined delivery."
        />
        <section className="py-16">
          <div className="mx-auto grid max-w-[1260px] gap-6 px-6 md:grid-cols-2">
            {content.blog.map((post, i) => (
              <GlassCard key={post.id} illustration={POST_ILLUST[i % POST_ILLUST.length]} className="flex flex-col rounded-2xl p-7">
                <div className="font-mono-code mb-3 flex items-center gap-3 text-[11px] text-zinc-400">
                  <span className="rounded-full border border-[#ff062b]/35 bg-[#ff062b]/10 px-2.5 py-0.5 text-[#ff4764]">
                    {post.category}
                  </span>
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="font-heading text-xl font-bold text-white sm:text-2xl">{post.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">{post.excerpt}</p>
                <p className="mt-5 border-t border-white/10 pt-3 text-xs text-zinc-500">By {post.author}</p>
              </GlassCard>
            ))}
          </div>
        </section>
      </main>
      <Footer brand={content.brand} />
    </div>
  );
}
