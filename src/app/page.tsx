import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, MoveUpRight, ShieldCheck, Workflow, Cpu, Cloud, Code2, Layers3 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getSiteContent } from "@/lib/db";

export const dynamic = "force-dynamic";

const categoryIcons: Record<string, React.ReactNode> = {
  Software: <Code2 />, Mobile: <Cpu />, Enterprise: <Layers3 />, "AI & Data": <Workflow />,
  Cloud: <Cloud />, Security: <ShieldCheck />, "Design & Growth": <MoveUpRight />,
};

export default async function HomePage() {
  const { content } = await getSiteContent();
  const services = content.services || [];
  const featured = services.slice(0, 8);
  const brand = content.brand;

  return (
    <div className="site-shell">
      <Navbar brandName={brand.name} tagline={brand.tagline} />
      <main>
        <section className="landing-hero">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
          <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
          <div className="hero-copy">
            <div className="eyebrow"><span className="live-dot" /> DIGITAL ENGINEERING / INDIA <span className="eyebrow-line" /></div>
            <h1>We engineer<br />what comes <span>next.</span></h1>
            <p className="hero-lead">{content.hero.subtitle}</p>
            <div className="hero-actions">
              <Link href="/contact" className="button-primary">Start a project <ArrowUpRight size={17} /></Link>
              <Link href="/services" className="button-quiet">Explore our capabilities <ArrowRight size={16} /></Link>
            </div>
            <div className="hero-proof">
              <span>{services.length}+ SERVICES</span><i />
              <span>SOFTWARE · AI · CLOUD · SECURITY</span><i />
              <span>ANANTA GROUP</span>
            </div>
          </div>
          <div className="hero-art" aria-label="AEVORA digital engineering visual">
            <div className="art-ring ring-outer" />
            <div className="art-ring ring-mid" />
            <div className="art-ring ring-inner" />
            <div className="art-core"><img src="/aevora-mark.png" alt="" /></div>
            <div className="art-cross art-cross-a" /><div className="art-cross art-cross-b" />
            <div className="art-label label-top"><span>01 / SYSTEMS</span><b>DESIGNED TO SCALE</b></div>
            <div className="art-label label-bottom"><span>02 / ENGINEERING</span><b>BUILT WITH INTENT</b></div>
            <div className="art-coordinate">25°36' N<br />85°08' E</div>
            <div className="art-status"><span /> SYSTEM ONLINE <b>AEV / 01</b></div>
            <div className="art-data"><span>AI CORE <b>98.4%</b></span><span>SECURE <b>ACTIVE</b></span><span>CLOUD <b>CONNECTED</b></span></div>
            <div className="art-scanline" aria-hidden="true" />
          </div>
          <a className="scroll-cue" href="#intro"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
          <div className="hero-index">A / 001</div>
        </section>

        <section className="ticker" aria-label="Capabilities">
          <div className="ticker-track">{[0,1].map(n => <span key={n}>SOFTWARE ENGINEERING <b>✳</b> ARTIFICIAL INTELLIGENCE <b>✳</b> CLOUD INFRASTRUCTURE <b>✳</b> CYBERSECURITY <b>✳</b> DIGITAL PRODUCTS <b>✳</b></span>)}</div>
        </section>

        <section className="intro-section section-wrap" id="intro">
          <div className="section-kicker"><span>01</span> / THE AEVORA APPROACH</div>
          <div className="intro-layout">
            <h2>Technology should move your business <em>forward.</em></h2>
            <div className="intro-text">
              <p>{content.about.paragraph2}</p>
              <p>{content.about.paragraph1}</p>
              <Link href="/about" className="text-link">Discover AEVORA <ArrowUpRight size={16} /></Link>
            </div>
          </div>
          <div className="metric-row">
            {(content.stats || []).map((stat, i) => <div className="metric" key={i}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
          </div>
        </section>

        <section className="services-section section-wrap" id="services">
          <div className="section-heading">
            <div><div className="section-kicker"><span>02</span> / WHAT WE DO</div><h2>One partner.<br /><em>Many possibilities.</em></h2></div>
            <div className="section-heading-aside"><p>From the first architecture sketch to the systems that run your business every day, we build digital capabilities around real operational needs.</p><Link href="/services" className="button-outline">All {services.length}+ services <ArrowUpRight size={16} /></Link></div>
          </div>
          <div className="service-grid">
            {featured.map((service, i) => <Link href="/services" className="service-tile" key={service.id}>
              <div className="tile-top"><span>{service.number || String(i+1).padStart(2,"0")}</span><span className="tile-icon">{categoryIcons[service.category] || <Layers3 />}</span></div>
              <div><span className="tile-category">{service.category}</span><h3>{service.title}</h3><p>{service.description}</p></div>
              <div className="tile-bottom"><span>EXPLORE SERVICE</span><ArrowUpRight size={17} /></div>
            </Link>)}
          </div>
        </section>

        <section className="manifesto-section">
          <div className="manifesto-inner">
            <div className="section-kicker"><span>03</span> / BUILT ON ENGINEERING DISCIPLINE</div>
            <h2>Digital ambition.<br /><em>Infrastructure-grade</em> thinking.</h2>
            <p>AEVORA Technologies is the software, cloud and AI division of {brand.parentCompany}. We bring the discipline of building things that last into every line of code, every platform and every partnership.</p>
            <Link href="/process" className="button-primary">How we work <ArrowUpRight size={17} /></Link>
          </div>
          <div className="manifesto-mark" aria-hidden="true">A</div>
        </section>

        <section className="principles-section section-wrap">
          <div className="section-kicker"><span>04</span> / OUR PRINCIPLES</div>
          <div className="principle-grid">
            {(content.about.highlights || []).map((item, i) => <article className="principle" key={item.tag}>
              <span>{item.tag}</span><h3>{item.title}</h3><p>{item.desc}</p>
            </article>)}
          </div>
        </section>

        <section className="closing-section">
          <div className="closing-content">
            <div className="section-kicker"><span>05</span> / YOUR NEXT CHAPTER</div>
            <h2>Have a challenge<br />worth <em>solving?</em></h2>
            <p>Let's turn the complex into something clear, useful and built to last.</p>
            <Link href="/contact" className="button-primary">Talk to our team <ArrowUpRight size={17} /></Link>
          </div>
          <div className="closing-aside"><span>AEVORA TECHNOLOGIES</span><strong>BUILD<br />WHAT'S<br /><i>NEXT.</i></strong><small>A DIVISION OF ANANTA INFRATECH SOLUTIONS</small></div>
        </section>
      </main>
      <Footer brand={brand} />
    </div>
  );
}
