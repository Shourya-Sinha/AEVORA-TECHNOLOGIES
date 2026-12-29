"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Cinematic loading experience — a multi-stage sequence:
 *   1. The giant capital "A" (the AEVORA symbol) appears first.
 *   2. As the load progresses toward 100%, the letters of
 *      "AEVORA TECHNOLOGIES" reveal ONE BY ONE.
 *   3. The brand slogan appears beneath the wordmark.
 *   4. A glowing, electrically-pulsing line sweeps from the first
 *      character "A" to the last character "S" — the "brand circuit".
 *   5. "WEBSITE READY" flashes, then the overlay fades out.
 *
 * BULLETPROOF: the overlay hides via THREE independent mechanisms so it
 * can never get stuck:
 *   1. A CSS animation on the overlay itself (preloaderSafety) that fades
 *      it out after a delay — runs even if all JS fails to hydrate.
 *   2. A JS setTimeout on mount.
 *   3. A window `load` event listener.
 *   (+ instant hide under prefers-reduced-motion.)
 */
const WORD = "AEVORA TECHNOLOGIES";

export default function Preloader() {
  const [phase, setPhase] = useState<"load" | "ready">("load");
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);
  const seqRef = useRef<number | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setProgress(100);
      setPhase("ready");
      const t = setTimeout(() => setHidden(true), 300);
      return () => clearTimeout(t);
    }

    // Animated progress 0 -> 100 across the loading window.
    let p = 0;
    const tick = () => {
      p += Math.random() * 7 + 2.5;
      if (p >= 100) {
        p = 100;
        setProgress(100);
        setPhase("ready");
        // Hold the "ready" beat, then reveal the sweep + dismiss.
        seqRef.current = window.setTimeout(() => setHidden(true), 2100);
        return;
      }
      setProgress(p);
      seqRef.current = window.setTimeout(tick, 90 + Math.random() * 70);
    };
    seqRef.current = window.setTimeout(tick, 250);

    // (2) JS hard-stop timeout.
    const hardStop = setTimeout(() => setHidden(true), 4200);

    // (3) Hide when the window finishes loading.
    const onLoad = () => setHidden(true);
    if (document.readyState === "complete") {
      setTimeout(onLoad, 900);
    } else {
      window.addEventListener("load", onLoad);
    }

    return () => {
      if (seqRef.current) clearTimeout(seqRef.current);
      clearTimeout(hardStop);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  // Number of characters revealed scales with progress (character build-up).
  const charCount = Math.round((progress / 100) * WORD.length);

  return (
    <div
      className={`preloader ${phase === "ready" ? "is-ready" : ""} ${hidden ? "is-hidden" : ""}`}
      aria-hidden={hidden}
      role="status"
      aria-label="Loading AEVORA Technologies"
    >
      {/* Atmospheric backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ED102C]/20 blur-[100px]" />
        <div
          className="absolute inset-x-0 bottom-1/4 h-px opacity-50"
          style={{ background: "linear-gradient(90deg, transparent, #ED102C, transparent)", boxShadow: "0 0 18px 2px #ED102C" }}
        />
        {/* faint scan grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#ED102C 1px, transparent 1px), linear-gradient(90deg, #ED102C 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="relative z-10 flex w-full max-w-[1100px] flex-col items-center px-6">
        {/* Stage 1 — the giant A */}
        <div
          className="preloader-a"
          style={{
            animation: phase === "load" ? "preAscend 0.7s cubic-bezier(0.16, 1, 0.3, 1) both" : "preAscend 0.5s ease both",
          }}
        >
          A
        </div>

        {/* Stage 2 — wordmark, characters revealed one-by-one */}
        <div
          className="relative mt-4 flex flex-wrap items-end justify-center gap-x-[0.18em] font-heading font-extrabold uppercase leading-none"
          style={{ fontSize: "clamp(1.4rem, 4.2vw, 3rem)", letterSpacing: "0.02em" }}
        >
          {WORD.split("").map((ch, i) => (
            <span
              key={i}
              className={`preloader-char ${i < charCount ? "is-on" : ""} ${i < charCount && i > 0 ? "is-glow" : ""}`}
              style={{ transitionDelay: `${i * 0.05}s` }}
            >
              {ch === " " ? "\u00A0" : ch}
            </span>
          ))}
          {/* Glowing sweep line travels across the wordmark when ready */}
          <span
            className="preloader-sweep"
            aria-hidden="true"
            style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0 }}
          />
        </div>

        {/* Stage 3 — slogan */}
        <div
          className={`mt-5 text-center font-mono-code text-[11px] uppercase tracking-[0.42em] text-[#B9B0B0] ${
            phase === "ready" ? "is-on" : ""
          }`}
          style={{ transition: "opacity 0.6s ease, transform 0.6s ease" }}
        >
          Architecting Tomorrow&rsquo;s Digital Infrastructure
        </div>

        {/* Stage 4 — progress / status line */}
        <div className="mt-8 w-full max-w-[320px]">
          <div className="mb-2 flex items-center justify-between font-mono-code text-[10px] uppercase tracking-[0.3em] text-[#807777]">
            <span>AEVORA</span>
            <span className={phase === "ready" ? "text-[#FF3048]" : ""}>
              {phase === "ready" ? "WEBSITE READY" : "INITIALIZING"}
            </span>
          </div>
          <div className="h-px w-full bg-white/10">
            <div
              className="h-px w-full bg-[#ED102C]"
              style={{
                animation: phase === "load" ? "preloadBar 2.4s cubic-bezier(0.65, 0, 0.35, 1) forwards" : "none",
                transform: phase === "ready" ? "scaleX(1)" : undefined,
              }}
            />
          </div>
          <div className="mt-2 text-right font-mono-code text-[10px] text-[#807777]">
            {Math.round(progress)}%
          </div>
        </div>
      </div>
    </div>
  );
}
