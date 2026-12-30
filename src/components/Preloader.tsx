"use client";

import { useEffect, useState } from "react";

const BRAND = "AEVORA";
const DURATION = 3600;

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 700 : DURATION;
    const started = performance.now();
    let frame = 0;
    let lastPaint = 0;
    let exitTimer: ReturnType<typeof setTimeout> | undefined;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(frame);
      setProgress(100);
      setLeaving(true);
      exitTimer = window.setTimeout(() => setHidden(true), reduced ? 80 : 650);
    };

    const update = (now: number) => {
      if (finished) return;
      const elapsed = Math.max(0, now - started);
      const next = Math.min(100, Math.floor((elapsed / duration) * 100));

      // Limit React updates while keeping the progress visibly responsive.
      if (now - lastPaint >= 40 || next === 100) {
        lastPaint = now;
        setProgress(next);
      }

      if (next >= 100) finish();
      else frame = requestAnimationFrame(update);
    };

    setProgress(1);
    frame = requestAnimationFrame(update);

    // A background-tab throttle or a stalled animation must never trap visitors.
    const failsafe = window.setTimeout(finish, duration + 1800);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(failsafe);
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
