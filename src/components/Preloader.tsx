"use client";

import React, { useEffect, useState } from "react";

/**
 * Signature loading experience: a giant "A" (the AEVORA symbol) assembles
 * with a red progress bar, then the overlay fades out.
 *
 * BULLRETPROOF: the overlay hides via THREE independent mechanisms so it can
 * never get stuck:
 *   1. A CSS animation on the overlay itself (preloaderSafety) that fades it
 *      out after a delay — this runs even if all JS fails to hydrate.
 *   2. A JS setTimeout on mount.
 *   3. A window `load` event listener.
 *   (+ instant hide under prefers-reduced-motion.)
 */
export default function Preloader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setHidden(true);
      return;
    }

    // (2) JS timeout.
    const t = setTimeout(() => setHidden(true), 1700);

    // (3) Hide when the window finishes loading.
    const onLoad = () => setHidden(true);
    if (document.readyState === "complete") {
      setTimeout(onLoad, 800);
    } else {
      window.addEventListener("load", onLoad);
    }

    return () => {
      clearTimeout(t);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  return (
    <div
      className={`preloader ${hidden ? "is-hidden" : ""}`}
      aria-hidden={hidden}
      role="status"
      aria-label="Loading AEVORA"
    >
      <div className="preloader-a">A</div>

      {/* Cinematic atmosphere behind the A */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ED102C]/25 blur-[90px]" />
        <div
          className="absolute inset-x-0 bottom-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, #ED102C, transparent)", boxShadow: "0 0 16px 2px #ED102C" }}
        />
      </div>

      <div className="absolute bottom-10 left-0 right-0 px-6">
        <div className="mx-auto max-w-[320px]">
          <div className="mb-2 flex items-center justify-between font-mono-code text-[10px] uppercase tracking-[0.3em] text-[#807777]">
            <span>AEVORA</span>
            <span>{hidden ? "READY" : "INITIALIZING"}</span>
          </div>
          <div className="h-px w-full bg-white/10">
            <div
              className="h-px w-full bg-[#ED102C]"
              style={{
                animation: "preloadBar 1.6s cubic-bezier(0.65, 0, 0.35, 1) forwards",
                opacity: hidden ? 0 : 1,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
