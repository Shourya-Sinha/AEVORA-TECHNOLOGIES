"use client";
import { useEffect, useRef, useState } from "react";
const BRAND = "AEVORA";
const DURATION = 4200;
export default function Preloader() {
  const numberRef = useRef<HTMLOutputElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);
  const [leaving, setLeaving] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 700 : DURATION;
    const started = Date.now();
    let timer: ReturnType<typeof setInterval> | undefined;
    let exitTimer: ReturnType<typeof setTimeout> | undefined;
    let finished = false;
    const paint = (value: number) => {
      const progress = Math.max(0, Math.min(100, Math.floor(value)));
      if (numberRef.current) numberRef.current.textContent = `${progress}%`;
      if (barRef.current) barRef.current.style.width = `${progress}%`;
      if (statusRef.current) statusRef.current.textContent = progress === 100 ? "SYSTEM READY" : progress < 28 ? "INITIALISING CORE SYSTEMS" : progress < 58 ? "LOADING DIGITAL ENVIRONMENT" : progress < 86 ? "SYNCHRONISING INTERFACE" : "FINALISING EXPERIENCE";
    };
    const finish = () => {
      if (finished) return;
      finished = true;
      if (timer) window.clearInterval(timer);
      paint(100);
      setLeaving(true);
      exitTimer = window.setTimeout(() => setHidden(true), reduced ? 80 : 650);
    };
    paint(0);
    timer = window.setInterval(() => {
      const progress = Math.min(100, ((Date.now() - started) / duration) * 100);
      paint(progress);
      if (progress >= 100) finish();
    }, 35);
    const failsafe = window.setTimeout(finish, duration + 2500);
    return () => {
      if (timer) window.clearInterval(timer);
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
        <div className="preloader-symbol"><span className="symbol-orbit orbit-a" /><span className="symbol-orbit orbit-b" /><img src="/aevora-mark.png" alt="" /></div>
        <div className="preloader-word" aria-label="AEVORA">{BRAND.split("").map((letter, index) => <span key={index} style={{ animationDelay: `${index * 95}ms` }}>{letter}</span>)}</div>
        <div className="preloader-tagline">TECHNOLOGIES <i /> ENGINEERING WHAT'S NEXT</div>
        <div className="preloader-energy"><span ref={barRef} /></div>
        <div className="preloader-status"><span ref={statusRef}>INITIALISING CORE SYSTEMS</span><output ref={numberRef}>0%</output></div>
      </div>
      <div className="preloader-bottom"><span>ANANTA INFRATECH SOLUTIONS</span><span>DESIGN · ENGINEERING · TECHNOLOGY</span></div>
    </div>
  );
}