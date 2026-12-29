"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

/**
 * Cinematic AEVORA TECHNOLOGIES logo-assembly preloader.
 *
 * Exact sequence:
 *   STEP 1 — Giant central geometric A (the real logo mark) scales up
 *            into the centre with cinematic red illumination.
 *   STEP 2 — Individual letters fly in FROM ALL DIRECTIONS (top, bottom,
 *            left, right, diagonals) at different distances/delays and
 *            assemble: "AEVORA" first, then the smaller "TECHNOLOGIES".
 *   STEP 3 — The real project slogan reveals underneath — smaller, ~half
 *            the wordmark width, fade + upward motion.
 *   STEP 4 — Thin horizontal red glowing lines draw in from both sides
 *            toward the centre, each with a bright glowing head and a
 *            subtle illuminated trail, symmetrically aligned.
 *   STEP 5 — The complete logo composition holds briefly.
 *   STEP 6 — Cinematic transition (red illumination spreading + scale +
 *            opacity) into the website.
 *
 * BULLETPROOF: hides via three independent mechanisms so it can never
 * stick: CSS preloaderSafety safety-net fade, JS setTimeout, and a
 * window `load` listener (+ instant hide under reduced-motion).
 *
 * SHOWS ONCE PER SESSION: a sessionStorage guard prevents re-showing on
 * client-side remounts / navigation.
 */
const WORD1 = "AEVORA";
const WORD2 = "TECHNOLOGIES";
const SLOGAN = "Engineering digital systems built for scale.";

// 8 flight directions (unit vectors).
const DIRS = [
  { ux: 0, uy: -1 }, // top
  { ux: 0, uy: 1 }, // bottom
  { ux: -1, uy: 0 }, // left
  { ux: 1, uy: 0 }, // right
  { ux: -1, uy: -1 }, // top-left
  { ux: 1, uy: -1 }, // top-right
  { ux: -1, uy: 1 }, // bottom-left
  { ux: 1, uy: 1 }, // bottom-right
];

// Per-letter flight distances (vw/vh) — varied so letters start at
// different distances from the centre.
const DISTS = [
  78, 62, 88, 70, 66, 82, 74, 60, 86, 72, 68, 80, 64, 84, 76, 60, 72,
];

type Step = "a" | "assemble" | "slogan" | "lines" | "done";

const SESSION_KEY = "aevora_preloader_shown";

export default function Preloader() {
  const [step, setStep] = useState<Step>("a");
  const [hidden, setHidden] = useState(false);
  const timers = useRef<number[]>([]);

  // Precompute per-letter flight params for both wordmark lines.
  const letters = useMemo(() => {
    const build = (word: string, startIdx: number) =>
      word
        .split("")
        .map((ch, i) => {
          const idx = startIdx + i;
          const dir = DIRS[idx % DIRS.length];
          const dist = DISTS[idx % DISTS.length];
          const rot = (idx % 2 === 0 ? 1 : -1) * (12 + (idx % 5) * 4);
          return {
            ch,
            dx: `${(dir.ux * dist).toFixed(0)}vw`,
            dy: `${(dir.uy * dist).toFixed(0)}vh`,
            rot: `${rot}deg`,
            delay: 0, // set below
          };
        });
    const w1 = build(WORD1, 0);
    // line 2 starts after line 1's last letter + a gap
    const line1Dur = (WORD1.length - 1) * 0.08;
    const w2 = build(WORD2, WORD1.length + 3);
    w1.forEach((l, i) => (l.delay = i * 0.08));
    w2.forEach((l, i) => (l.delay = line1Dur + 0.22 + i * 0.06));
    return { w1, w2 };
  }, []);

  useEffect(() => {
    const clearAll = () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Show once per session.
    let alreadyShown = false;
    try {
      alreadyShown = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      alreadyShown = false;
    }

    if (alreadyShown || reduce) {
      // Skip the animation entirely (already shown this session / reduced motion).
      setStep("done");
      const t = setTimeout(() => setHidden(true), reduce ? 0 : 250);
      if (!alreadyShown) {
        try {
          sessionStorage.setItem(SESSION_KEY, "1");
        } catch {
          /* ignore */
        }
      }
      return () => clearTimeout(t);
    }

    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* ignore */
    }

    // STEP 1: A is animating in via CSS from mount.
    // STEP 2: start the letter assembly.
    const assembleAt = 450;
    timers.current.push(window.setTimeout(() => setStep("assemble"), assembleAt));

    // STEP 3: slogan after the last letter lands.
    const lastDelay =
      letters.w2[letters.w2.length - 1].delay + 0.6;
    const sloganAt = assembleAt + lastDelay * 1000 + 250;
    timers.current.push(window.setTimeout(() => setStep("slogan"), sloganAt));

    // STEP 4: glowing lines.
    const linesAt = sloganAt + 650;
    timers.current.push(window.setTimeout(() => setStep("lines"), linesAt));

    // STEP 5 -> 6: hold, then transition out.
    const doneAt = linesAt + 1700;
    timers.current.push(window.setTimeout(() => setStep("done"), doneAt));
    timers.current.push(window.setTimeout(() => setHidden(true), doneAt + 480));

    // Hard-stop fallback.
    timers.current.push(window.setTimeout(() => setHidden(true), 6600));

    // Hide when the window finishes loading.
    const onLoad = () => setHidden(true);
    if (document.readyState === "complete") {
      timers.current.push(window.setTimeout(onLoad, 1400));
    } else {
      window.addEventListener("load", onLoad);
    }

    return () => {
      clearAll();
      window.removeEventListener("load", onLoad);
    };
  }, []);

  const charsOn = step !== "a";
  const showSlogan = step === "slogan" || step === "lines" || step === "done";
  const showLines = step === "lines" || step === "done";
  const isDone = step === "done";

  return (
    <div
      className={`preloader ${isDone ? "is-done" : ""} ${hidden ? "is-hidden" : ""}`}
      aria-hidden={hidden}
      role="status"
      aria-label="Loading AEVORA Technologies"
    >
      {/* Subtle atmospheric red illumination behind the composition */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="preloader-ambient" />
      </div>

      <div className={`preloader-stack ${isDone ? "is-leaving" : ""}`}>
        {/* STEP 1 — giant central geometric A (real logo mark) */}
        <div
          className="preloader-a"
          style={{ animation: "preAInto 0.7s cubic-bezier(0.16, 1, 0.3, 1) both" }}
        >
          <img
            src="/aevora-mark.png"
            alt="AEVORA"
            className="preloader-a-img"
            draggable={false}
          />
        </div>

        {/* STEP 2 — wordmark: letters fly in from all directions */}
        <div className="preloader-word">
          <div className="preloader-line1">
            {letters.w1.map((l, i) => (
              <span
                key={i}
                className={`preloader-char ${charsOn ? "is-on" : ""}`}
                style={
                  {
                    "--dx": l.dx,
                    "--dy": l.dy,
                    "--rot": l.rot,
                    animationDelay: `${l.delay}s`,
                  } as React.CSSProperties
                }
              >
                {l.ch}
              </span>
            ))}
          </div>
          <div className="preloader-line2">
            {letters.w2.map((l, i) => (
              <span
                key={i}
                className={`preloader-char ${charsOn ? "is-on" : ""}`}
                style={
                  {
                    "--dx": l.dx,
                    "--dy": l.dy,
                    "--rot": l.rot,
                    animationDelay: `${l.delay}s`,
                  } as React.CSSProperties
                }
              >
                {l.ch}
              </span>
            ))}
          </div>

          {/* STEP 3 — slogan */}
          <div className={`preloader-slogan ${showSlogan ? "is-on" : ""}`}>
            {SLOGAN}
          </div>

          {/* STEP 4 — symmetric glowing lines */}
          <div className="preloader-lines">
            <div className={`glow-line ${showLines ? "is-on" : ""}`}>
              <span className="glow-fill lf" />
              <span className="glow-fill rf" />
              <span className="glow-head lh" />
              <span className="glow-head rh" />
            </div>
            <div className={`glow-line ${showLines ? "is-on" : ""}`}>
              <span className="glow-fill lf" />
              <span className="glow-fill rf" />
              <span className="glow-head lh" />
              <span className="glow-head rh" />
            </div>
          </div>
        </div>
      </div>

      {/* STEP 6 — red illumination spread during transition */}
      <div className="preloader-flash" aria-hidden="true" />
    </div>
  );
}
