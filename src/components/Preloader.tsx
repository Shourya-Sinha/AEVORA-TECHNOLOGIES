"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

/**
 * Cinematic AEVORA TECHNOLOGIES preloader — full sequence:
 *
 *   1. The big A logo appears and does a CINEMATIC ZOOM: zoom in
 *      (grows big) then zoom out (big -> small), settling as the mark.
 *   2. Letters fly in ONE BY ONE from around the screen and assemble
 *      the full company name: AEVORA TECHNOLOGIES.
 *   3. The company slogan reveals underneath.
 *   4. A cinematic loading line fills 1% -> 100% with a glowing head
 *      and a live percentage counter.
 *   5. When everything is complete, a cinematic transition reveals the
 *      website.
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

// 8 flight directions for the letters.
const DIRS = [
  { ux: 0, uy: -1 },
  { ux: 0, uy: 1 },
  { ux: -1, uy: 0 },
  { ux: 1, uy: 0 },
  { ux: -1, uy: -1 },
  { ux: 1, uy: -1 },
  { ux: -1, uy: 1 },
  { ux: 1, uy: 1 },
];
const DISTS = [78, 62, 88, 70, 66, 82, 74, 60, 86, 72, 68, 80, 64, 84, 76, 60, 72, 88];

type Phase = "zoom" | "assemble" | "slogan" | "loading" | "done";
const SESSION_KEY = "aevora_preloader_shown";

export default function Preloader() {
  const [phase, setPhase] = useState<Phase>("zoom");
  const [pct, setPct] = useState(0);
  const [hidden, setHidden] = useState(false);
  const timers = useRef<number[]>([]);

  const letters = useMemo(() => {
    const build = (word: string, startIdx: number, step: number) =>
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
            delay: step * i,
          };
        });
    const w1 = build(WORD1, 0, 0.08);
    const w2 = build(WORD2, WORD1.length + 3, 0.06);
    return { w1, w2 };
  }, []);

  useEffect(() => {
    const clearAll = () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alreadyShown = false;
    try {
      alreadyShown = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      alreadyShown = false;
    }

    if (alreadyShown || reduce) {
      setPhase("done");
      setPct(100);
      const t = setTimeout(() => setHidden(true), reduce ? 0 : 200);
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

    // STEP 1: A zoom (CSS). Move to letters as the zoom finishes.
    const assembleAt = 1150;
    timers.current.push(window.setTimeout(() => setPhase("assemble"), assembleAt));

    // STEP 2: letters assemble. Slogan once the last letter lands.
    const lastDelay =
      letters.w1[letters.w1.length - 1].delay +
      0.22 +
      letters.w2[letters.w2.length - 1].delay;
    const sloganAt = assembleAt + lastDelay * 1000 + 350;
    timers.current.push(window.setTimeout(() => setPhase("slogan"), sloganAt));

    // STEP 3: slogan shows -> STEP 4: cinematic loading 1% -> 100%.
    const loadingAt = sloganAt + 700;
    timers.current.push(window.setTimeout(() => setPhase("loading"), loadingAt));

    // Drive the percentage 1 -> 100 across the loading window.
    let p = 0;
    const loadTick = () => {
      p += Math.random() * 6 + 2.5;
      if (p >= 100) {
        p = 100;
        setPct(100);
        return;
      }
      setPct(Math.round(p));
      timers.current.push(window.setTimeout(loadTick, 70 + Math.random() * 60));
    };
    timers.current.push(window.setTimeout(loadTick, loadingAt + 200));

    // STEP 5: all complete -> hold -> cinematic transition out.
    const doneAt = loadingAt + 2100;
    timers.current.push(window.setTimeout(() => setPhase("done"), doneAt));
    timers.current.push(
      window.setTimeout(() => setHidden(true), doneAt + 650)
    );

    // Hard-stop fallback.
    timers.current.push(window.setTimeout(() => setHidden(true), 6800));

    // Hide when the window finishes loading.
    const onLoad = () => setHidden(true);
    if (document.readyState === "complete") {
      timers.current.push(window.setTimeout(onLoad, 1800));
    } else {
      window.addEventListener("load", onLoad);
    }

    return () => {
      clearAll();
      window.removeEventListener("load", onLoad);
    };
  }, []);

  const charsOn = phase !== "zoom";
  const showSlogan = phase === "slogan" || phase === "loading" || phase === "done";
  const showLoading = phase === "loading" || phase === "done";
  const isDone = phase === "done";
  const loadingLineWidth = `${pct}%`;

  return (
    <div
      className={`preloader ${isDone ? "is-exiting" : ""} ${hidden ? "is-hidden" : ""}`}
      aria-hidden={hidden}
      role="status"
      aria-label="Loading AEVORA Technologies"
    >
      {/* Ambient red illumination */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="preloader-ambient" />
      </div>

      {/* Cinematic red illumination spread during transition */}
      <div className="preloader-flash" aria-hidden="true" />

      <div className={`preloader-stack ${isDone ? "is-leaving" : ""}`}>
        {/* STEP 1 — big A with cinematic zoom in -> zoom out (big -> small) */}
        <div className="preloader-a" style={{ animation: "preAZoom 1.1s cubic-bezier(0.65, 0, 0.35, 1) both" }}>
          <img src="/aevora-mark.png" alt="AEVORA" className="preloader-a-img" draggable={false} />
        </div>

        {/* STEP 2 — letters assemble the full company name */}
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

          {/* STEP 4 — cinematic loading line 1% -> 100% */}
          <div className={`preloader-loading ${showLoading ? "is-on" : ""}`}>
            <div className="preloader-loading-bar">
              <div className="preloader-loading-fill" style={{ width: loadingLineWidth }} />
              <span className="preloader-loading-head" style={{ left: loadingLineWidth }} />
            </div>
            <div className="preloader-loading-pct">
              {pct}%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
