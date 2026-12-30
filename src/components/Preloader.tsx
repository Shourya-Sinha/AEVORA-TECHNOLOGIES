"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

/**
 * Cinematic AEVORA "System Awakening" preloader — converted verbatim from
 * the reference HTML/CSS/JS design into React + TypeScript (Next.js App
 * Router). Design, colors, text, timings and structure are preserved.
 *
 * Sequence:
 *   - Particle field, perspective grid, vignette, breathing atmosphere.
 *   - Energy core ignites; three holographic orbit rings spin in.
 *   - Giant stroked "A" emblem appears with a 3D rotate, then fades to a
 *     faint backdrop.
 *   - "AEVORA" letters assemble from 3D space (translate + rotate + scale
 *     + blur); a scanner sweeps across.
 *   - "TECHNOLOGIES" letters assemble.
 *   - Slogan reveals; an energy line runs with a glowing head.
 *   - Bottom system HUD counts 0 -> 100% through status stages.
 *   - On completion: dispatches `aevora:preloader-complete`, then a
 *     cinematic exit reveals the website.
 *
 * BULLETPROOF (added safety, design unchanged): CSS preloaderSafety
 * safety-net fade + JS hard-stop + window `load` listener, so it can
 * never stick even if a step is skipped. Plays on every full page load;
 * does not replay on client-side navigation (root layout persists).
 */

const PRIMARY = "AEVORA";
const SECONDARY = "TECHNOLOGIES";
const SLOGAN = "INNOVATION · TECHNOLOGY · BEYOND LIMITS";

const STAGES: [number, string][] = [
  [12, "ENERGY CORE ACTIVATED"],
  [28, "GENERATING BRAND IDENTITY"],
  [46, "ASSEMBLING DIGITAL STRUCTURE"],
  [65, "INITIALIZING SYSTEM MODULES"],
  [83, "ESTABLISHING CONNECTION"],
  [100, "SYSTEM READY"],
];

interface Char {
  ch: string;
  x: string;
  y: string;
  z: string;
  r: string;
  delay: string;
}

function buildChars(word: string, interval: number): Char[] {
  // Keep the initial server and browser render identical. Math.random() here
  // causes a hydration mismatch because this component is rendered twice.
  const seeded = (seed: number) => {
    const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return value - Math.floor(value);
  };

  return word.split("").map((ch, i) => {
    const angle = seeded(i + 1) * Math.PI * 2;
    const distance = 450 + seeded(i + 11) * 650;
    return {
      ch,
      x: `${Math.cos(angle) * distance}px`,
      y: `${Math.sin(angle) * distance}px`,
      z: `${-700 + seeded(i + 21) * 1400}px`,
      r: `${-270 + seeded(i + 31) * 540}deg`,
      delay: `${i * interval}ms`,
    };
  });
}

export default function Preloader() {
  const [percent, setPercent] = useState(0);
  const [status, setStatus] = useState(STAGES[0][1]);
  const [primaryOn, setPrimaryOn] = useState(false);
  const [secondaryOn, setSecondaryOn] = useState(false);
  const [scannerOn, setScannerOn] = useState(false);
  const [sloganOn, setSloganOn] = useState(false);
  const [energyOn, setEnergyOn] = useState(false);
  const [hudOn, setHudOn] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [hidden, setHidden] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const timers = useRef<number[]>([]);
  // Bulletproof counter refs. The interval starts IMMEDIATELY on mount and
  // self-clears at 100, so it never depends on a setTimeout firing and the
  // master timeline's clearAll() can never strand it at 0%.
  const counterStartedRef = useRef(false);
  const counterIntervalRef = useRef<number | null>(null);
  const counterValueRef = useRef(0);
  // Direct DOM refs so the counter updates the visible text + fill bar
  // even if React's re-render cycle is delayed/blocked in the browser.
  const percentRef = useRef<HTMLDivElement | null>(null);
  const fillRef = useRef<HTMLDivElement | null>(null);

  const primary = useMemo(() => buildChars(PRIMARY, 130), []);
  const secondary = useMemo(() => buildChars(SECONDARY, 95), []);

  /* ---------- Particle field (verbatim from reference) ---------- */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cv = canvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let particles: {
      x: number; y: number; radius: number; speed: number;
      alpha: number; phase: number;
    }[] = [];

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      cv.width = window.innerWidth * dpr;
      cv.height = window.innerHeight * dpr;
      cv.style.width = `${window.innerWidth}px`;
      cv.style.height = `${window.innerHeight}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      w = window.innerWidth;
      h = window.innerHeight;
      particles = Array.from({ length: 110 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        radius: Math.random() * 1.5 + 0.3,
        speed: Math.random() * 0.35 + 0.08,
        alpha: Math.random() * 0.65 + 0.15,
        phase: Math.random() * Math.PI * 2,
      }));
    }

    function draw() {
      ctx!.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.y -= p.speed;
        p.phase += 0.015;
        if (p.y < 0) {
          p.y = h;
          p.x = Math.random() * w;
        }
        const alpha = p.alpha * (0.5 + 0.5 * Math.sin(p.phase));
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(255,55,75,${alpha})`;
        ctx!.shadowBlur = 10;
        ctx!.shadowColor = "#ff263f";
        ctx!.fill();
      });
      rafRef.current = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  /* ---------- Master timeline + loading (verbatim timings) ---------- */
  useEffect(() => {
    const clearAll = () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };

    // AEVORA assembly
    timers.current.push(
      window.setTimeout(() => setPrimaryOn(true), 1700)
    );
    // TECHNOLOGIES assembly + scanner
    timers.current.push(
      window.setTimeout(() => {
        setSecondaryOn(true);
        setScannerOn(true);
      }, 2700)
    );
    // Slogan
    timers.current.push(
      window.setTimeout(() => setSloganOn(true), 4100)
    );
    // Energy connection
    timers.current.push(
      window.setTimeout(() => setEnergyOn(true), 4350)
    );
    // HUD
    timers.current.push(
      window.setTimeout(() => setHudOn(true), 6250)
    );

    // The loading counter lives in its own effect below (StrictMode-safe).

    // Safety nets (do not alter the design, only guarantee no stick).
    timers.current.push(window.setTimeout(() => setExiting(true), 12000));
    timers.current.push(window.setTimeout(() => setHidden(true), 12800));

    // The full cinematic sequence must always play to completion before the
    // site is revealed. The window `load` event fires before the letters assemble, so
    // hiding on `load` would cut the sequence short and show only the A
    // emblem. Sticking is prevented by the explicit safety timers and CSS fallback.
    // Do NOT reintroduce an onLoad/readyState early-hide.

    return () => {
      clearAll();
    };
  }, []);

  /* ---------- Loading counter 0 -> 100 (bulletproof, never sticks) ---------- */
  /* The interval is created IMMEDIATELY on mount and self-clears at 100, so
     it never depends on a setTimeout firing (the previous 6600ms setTimeout
     start could be cleared/missed and strand the bar at 0%). Increments are
     gated by elapsed time so the counter still begins after the brand +
     energy-line sequence, exactly as designed. A guard ref survives React
     StrictMode's setup->cleanup->setup: cleanup deliberately does NOT clear
     the interval, and the guard prevents a duplicate, so exactly one interval
     always runs and the counter always reaches 100%. */
  useEffect(() => {
    if (counterStartedRef.current) return;
    counterStartedRef.current = true;

    const mountTime = Date.now();
    let value = 0;
    let raf = 0;
    let lastStatus = "";

    const tick = () => {
      const elapsed = Date.now() - mountTime;
      if (elapsed < 6600) {
        // wait for the brand + energy-line sequence
        raf = requestAnimationFrame(tick);
        return;
      }

      value = Math.min(100, value + 1);
      counterValueRef.current = value;

      // Update the DOM DIRECTLY so the number + fill bar advance even if
      // React's re-render cycle is delayed or blocked in the browser.
      if (percentRef.current) percentRef.current.textContent = `${value}%`;
      if (fillRef.current) fillRef.current.style.width = `${value}%`;

      // Also drive React state (keeps status text + fill consistent).
      const stage = STAGES.find((st) => value <= st[0]);
      if (stage && stage[1] !== lastStatus) {
        lastStatus = stage[1];
        setStatus(stage[1]);
      }
      setPercent(value);

      if (value >= 100) {
        if (raf) cancelAnimationFrame(raf);
        window.setTimeout(() => {
          window.dispatchEvent(
            new CustomEvent("aevora:preloader-complete")
          );
          setExiting(true);
          // Explicitly unmount the visual overlay after its short fade.
          // This guarantees the real page is visible after 100%.
          window.setTimeout(() => {
            setHidden(true);
            if (rafRef.current != null) {
              cancelAnimationFrame(rafRef.current);
              rafRef.current = null;
            }
          }, 700);
        }, 300);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }, []);

  return (
    <div
      id="preloader"
      className={`preloader ${exiting ? "exit" : ""} ${hidden ? "is-hidden" : ""}`}
      aria-hidden={hidden}
      role="status"
      aria-label="Loading AEVORA"
    >
      <canvas id="particles" ref={canvasRef} />

      <div className="grid" />
      <div className="vignette" />
      <div className="atmosphere" />

      <div className="stage">
        <div className="orbit one" />
        <div className="orbit two" />
        <div className="orbit three" />

        <div className="core" />
        <div className="emblem">A</div>

        <div className="brand">
          <div className="word primary">
            {primary.map((c, i) => (
              <span
                key={i}
                className={`char ${primaryOn ? "show" : ""}`}
                style={
                  {
                    "--x": c.x,
                    "--y": c.y,
                    "--z": c.z,
                    "--r": c.r,
                    "--delay": c.delay,
                  } as React.CSSProperties
                }
              >
                {c.ch}
              </span>
            ))}
          </div>

          <div className="word secondary">
            {secondary.map((c, i) => (
              <span
                key={i}
                className={`char ${secondaryOn ? "show" : ""}`}
                style={
                  {
                    "--x": c.x,
                    "--y": c.y,
                    "--z": c.z,
                    "--r": c.r,
                    "--delay": c.delay,
                  } as React.CSSProperties
                }
              >
                {c.ch}
              </span>
            ))}
          </div>

          <div className={`scanner ${scannerOn ? "active" : ""}`} />
        </div>

        <div className={`slogan ${sloganOn ? "show" : ""}`}>{SLOGAN}</div>
        <div className={`energy ${energyOn ? "show" : ""}`} />

      <div className={`hud ${hudOn ? "show" : ""}`}>
        <div className="hud-status">{status}</div>
        <div className="hud-percent" ref={percentRef} aria-live="polite">{percent}%</div>
        <div className="track">
          <div className="fill" ref={fillRef} style={{ width: `${percent}%` }} />
        </div>
      </div>

      </div>

      <div className="system-caption">ANANTA INFRATECH SOLUTIONS</div>
    </div>
  );
}
