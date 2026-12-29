"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

/**
 * Cinematic loading experience — the exact sequence requested:
 *   1. The big capital "A" appears, centered, coming in from anywhere.
 *   2. Small letters fly in FROM THE SCREEN EDGES (any side) and
 *      assemble to form the company name "AEVORA TECHNOLOGIES".
 *   3. Just below the name, the slogan shows — small form, about half
 *      the width of the company name.
 *   4. A glowing line with a glowing head draws across, only as wide as
 *      the company name, fully displayed.
 *   5. The overlay then fades out.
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
const SLOGAN = "Architecting Tomorrow's Digital Infrastructure";

// Edge origins each letter flies in from. Large offsets push them to the
// screen edges so they visibly enter "from anywhere" and converge.
const DIRS = [
  { dx: "62vw", dy: "0", rot: 24 }, // from right
  { dx: "-62vw", dy: "0", rot: -24 }, // from left
  { dx: "0", dy: "-56vh", rot: -14 }, // from top
  { dx: "-62vw", dy: "0", rot: -22 }, // from left
  { dx: "62vw", dy: "0", rot: 22 }, // from right
  { dx: "0", dy: "50vh", rot: 16 }, // from bottom
];

type Step = "a" | "assemble" | "slogan" | "line" | "done";

export default function Preloader() {
  const [step, setStep] = useState<Step>("a");
  const [hidden, setHidden] = useState(false);
  const timers = useRef<number[]>([]);

  // Deterministic, well-spread edge directions per letter.
  const dirs = useMemo(
    () => WORD.split("").map((_, i) => DIRS[(i * 5 + 1) % DIRS.length]),
    []
  );

  useEffect(() => {
    const clearAll = () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStep("done");
      const t = setTimeout(() => setHidden(true), 250);
      return () => clearTimeout(t);
    }

    // Big A ascends immediately via CSS. Letters assemble staggered.
    const assembleStart = 480;
    const charDelay = 110;
    timers.current.push(
      window.setTimeout(() => setStep("assemble"), assembleStart)
    );

    // Slogan appears just after the last letter assembles.
    const sloganAt = assembleStart + WORD.length * charDelay + 220;
    timers.current.push(window.setTimeout(() => setStep("slogan"), sloganAt));

    // Glowing line draws across after the slogan.
    const lineAt = sloganAt + 650;
    timers.current.push(window.setTimeout(() => setStep("line"), lineAt));

    // Hold the fully-displayed line, then dismiss.
    const doneAt = lineAt + 1700;
    timers.current.push(window.setTimeout(() => setStep("done"), doneAt));
    timers.current.push(window.setTimeout(() => setHidden(true), doneAt + 220));

    // (2) JS hard-stop timeout.
    timers.current.push(window.setTimeout(() => setHidden(true), 5400));

    // (3) Hide when the window finishes loading.
    const onLoad = () => setHidden(true);
    if (document.readyState === "complete") {
      timers.current.push(window.setTimeout(onLoad, 1200));
    } else {
      window.addEventListener("load", onLoad);
    }

    return () => {
      clearAll();
      window.removeEventListener("load", onLoad);
    };
  }, []);

  const charsOn = step !== "a"; // letters visible from assemble onward
  const showSlogan = step === "slogan" || step === "line" || step === "done";
  const showLine = step === "line" || step === "done";

  return (
    <div
      className={`preloader ${hidden ? "is-hidden" : ""} ${step === "done" ? "is-done" : ""}`}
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
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#ED102C 1px, transparent 1px), linear-gradient(90deg, #ED102C 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="preloader-stack">
        {/* Stage 1 — the big A, centered, ascending in from anywhere */}
        <div
          className="preloader-a"
          style={{ animation: "preAscend 0.7s cubic-bezier(0.16, 1, 0.3, 1) both" }}
        >
          A
        </div>

        {/* Stages 2–4 — wordmark (letters fly in from edges), slogan, glowing line */}
        <div className="preloader-word">
          {/* Stage 2 — company name, letters assemble from screen edges */}
          <div className="preloader-name">
            {WORD.split("").map((ch, i) => (
              <span
                key={i}
                className={`preloader-char ${charsOn ? "is-on" : ""}`}
                style={
                  {
                    "--dx": dirs[i].dx,
                    "--dy": dirs[i].dy,
                    "--rot": `${dirs[i].rot}deg`,
                    animationDelay: `${i * 0.05}s`,
                  } as React.CSSProperties
                }
              >
                {ch === " " ? "\u00A0" : ch}
              </span>
            ))}
          </div>

          {/* Stage 3 — slogan, small form, half the company-name width */}
          <div className={`preloader-slogan ${showSlogan ? "is-on" : ""}`}>
            {SLOGAN}
          </div>

          {/* Stage 4 — glowing line with glowing head, full company-name width */}
          <div className="preloader-line-wrap">
            <span className={`preloader-line ${showLine ? "is-on" : ""}`} />
          </div>
        </div>
      </div>
    </div>
  );
}
