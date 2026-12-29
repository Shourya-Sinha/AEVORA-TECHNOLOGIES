"use client";

import React, { useEffect, useState } from "react";

/**
 * Signature loading experience: a giant "A" (the AEVORA symbol) assembles
 * with a red progress bar, then the overlay fades out. Respects reduced-motion
 * (skips quickly) and never blocks if the page is already interactive.
 */
export default function Preloader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = reduce ? 300 : 1900;
    const t = setTimeout(() => setHidden(true), delay);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={`preloader ${hidden ? "is-hidden" : ""}`} aria-hidden={hidden}>
      <div className="preloader-a">A</div>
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
