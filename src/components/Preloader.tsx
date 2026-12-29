"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Cinematic AEVORA opening — ONLY the big geometric A logo.
 *
 * Sequence:
 *   1. The large geometric A (the real logo mark) appears in the centre,
 *      scaling up smoothly from a smaller size with cinematic red
 *      illumination.
 *   2. It holds briefly as the sole focus.
 *   3. A cinematic transition (red illumination spreading across the
 *      screen + scale + opacity) reveals the website.
 *
 * No words, no loading text, no letter assembly, no slogan, no lines —
 * only the big A.
 *
 * BULLETPROOF: hides via three independent mechanisms so it can never
 * stick: CSS preloaderSafety safety-net fade, JS setTimeout, and a
 * window `load` listener (+ instant hide under reduced-motion).
 *
 * SHOWS ONCE PER SESSION: a sessionStorage guard prevents re-showing on
 * client-side remounts / navigation.
 */
const SESSION_KEY = "aevora_preloader_shown";

type Phase = "enter" | "hold" | "exit";

export default function Preloader() {
  const [phase, setPhase] = useState<Phase>("enter");
  const [hidden, setHidden] = useState(false);
  const timers = useRef<number[]>([]);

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
      setPhase("exit");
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

    // Phase 1: A is entering (CSS handles the entrance animation).
    // Phase 2: hold the A as the sole focus.
    const holdAt = 1300;
    timers.current.push(window.setTimeout(() => setPhase("hold"), holdAt));

    // Phase 3: cinematic exit, then dismiss.
    const exitAt = holdAt + 1500;
    timers.current.push(window.setTimeout(() => setPhase("exit"), exitAt));
    timers.current.push(
      window.setTimeout(() => setHidden(true), exitAt + 650)
    );

    // Hard-stop fallback.
    timers.current.push(window.setTimeout(() => setHidden(true), 5000));

    // Hide when the window finishes loading.
    const onLoad = () => setHidden(true);
    if (document.readyState === "complete") {
      timers.current.push(window.setTimeout(onLoad, 1600));
    } else {
      window.addEventListener("load", onLoad);
    }

    return () => {
      clearAll();
      window.removeEventListener("load", onLoad);
    };
  }, []);

  return (
    <div
      className={`preloader preloader-a-only ${phase === "exit" ? "is-exiting" : ""} ${hidden ? "is-hidden" : ""}`}
      aria-hidden={hidden}
      role="status"
      aria-label="Loading AEVORA"
    >
      {/* Atmospheric red illumination behind the A */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="preloader-ambient" />
      </div>

      {/* Cinematic red illumination spread during the transition */}
      <div className="preloader-flash" aria-hidden="true" />

      {/* The big A — sole focus */}
      <div className={`preloader-stage ${phase === "exit" ? "is-leaving" : ""}`}>
        <div
          className="preloader-a"
          style={{
            animation:
              phase === "enter"
                ? "preAInto 1s cubic-bezier(0.16, 1, 0.3, 1) both"
                : "none",
          }}
        >
          <img
            src="/aevora-mark.png"
            alt="AEVORA"
            className="preloader-a-img"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
