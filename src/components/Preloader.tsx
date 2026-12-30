"use client";

import { useEffect, useState } from "react";

const BRAND = "AEVORA";
const DURATION = 3200;

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const started = Date.now();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 900 : DURATION;
    let exitTimer: ReturnType<typeof setTimeout> | undefined;

    const tick = window.setInterval(() => {
      const next = Math.min(100, Math.floor(((Date.now() - started) / duration) * 100));
      setProgress(next);
      if (next >= 100) {
        window.clearInterval(tick);
        setLeaving(true);
        exitTimer = window.setTimeout(() => setHidden(true), reduced ? 80 : 650);
      }
    }, 32);

    return () => {
      window.clearInterval(tick);
      if (exitTimer) window.clearTimeout(exitTimer);
    };
  }, []);

  if (hidden) return null;

  return (
    <div className={`aevora-preloader ${leaving ? "is-leaving" : ""}`} role="status" aria-label="Loading AEVORA Technologies">
      <div className="preloader-noise" />
      <div className="preloader-coordinate coordinate-left">AEV / SYS<br />IND · 001</div>
      <div className="preloader-coordinate coordinate-right">INITIALISING<br />DIGITAL SYSTEMS</div>
      <div className="preloader-center">
        <div className="preloader-symbol">
          <span className="symbol-orbit orbit-a" />
          <span className="symbol-orbit orbit-b" />
          <img src="/aevora-mark.png" alt="" />
        </div>
        <div className="preloader-word" aria-label="AEVORA">
          {BRAND.split("").map((letter, index) => <span key={index} style={{ animationDelay: `${index * 95}ms` }}>{letter}</span>)}
        </div>
        <div className="preloader-tagline">TECHNOLOGIES <i /> ENGINEERING WHAT'S NEXT</div>
        <div className="preloader-energy"><span style={{ width: `${progress}%` }} /></div>
        <div className="preloader-status"><span>{progress < 100 ? "BUILDING YOUR DIGITAL EXPERIENCE" : "SYSTEM READY"}</span><b>{progress}%</b></div>
      </div>
      <div className="preloader-bottom"><span>ANANTA INFRATECH SOLUTIONS</span><span>DESIGN · ENGINEERING · TECHNOLOGY</span></div>
    </div>
  );
}
