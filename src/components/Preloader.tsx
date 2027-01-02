"use client";

import { useEffect, useState } from "react";

const DURATION = 5200;

const getStatus = (progress: number) => {
  if (progress >= 100) return "SYSTEM READY";
  if (progress < 25) return "INITIALISING CORE SYSTEMS";
  if (progress < 55) return "LOADING DIGITAL ENVIRONMENT";
  if (progress < 82) return "SYNCHRONISING INTERFACE";
  return "FINALISING EXPERIENCE";
};

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 900 : DURATION;
    const startedAt = performance.now();
    let frame = 0;
    // let exitTimer: ReturnType<typeof setTimeout> | undefined;
    let exitTimer: number | undefined;
    let disposed = false;

    const tick = (now: number) => {
      if (disposed) return;
      const value = Math.min(100, Math.round(((now - startedAt) / duration) * 100));
      setProgress(value);
      if (value >= 100) {
        setLeaving(true);
        exitTimer = window.setTimeout(() => {
          if (!disposed) setHidden(true);
        }, reduced ? 80 : 700);
        return;
      }
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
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
          {"AEVORA".split("").map((letter, index) => (
            <span key={index} style={{ animationDelay: `${index * 95}ms` }}>{letter}</span>
          ))}
        </div>
        <div className="preloader-tagline">TECHNOLOGIES <i /> ENGINEERING WHAT'S NEXT</div>
        <div className="preloader-energy" role="progressbar" aria-label="Loading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
          <span style={{ width: `${progress}%` }} />
        </div>
        <div className="preloader-status">
          <span>{getStatus(progress)}</span>
          <output>{progress}%</output>
        </div>
      </div>
      <div className="preloader-bottom"><span>ANANTA INFRATECH SOLUTIONS</span><span>DESIGN · ENGINEERING · TECHNOLOGY</span></div>
    </div>
  );
}
