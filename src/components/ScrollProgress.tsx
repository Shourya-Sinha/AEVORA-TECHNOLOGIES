"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Top scroll-progress bar. Throttled with requestAnimationFrame for a
 * buttery, tear-free update, and tracks both the scroll position and the
 * full document height so the fill stays accurate as lazy content loads.
 */
export default function ScrollProgress() {
  const [pct, setPct] = useState(0);
  const rafRef = useRef<number | null>(null);
  const pctRef = useRef(0);

  useEffect(() => {
    const compute = () => {
      rafRef.current = null;
      const y = window.scrollY || document.documentElement.scrollTop;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const next = docH > 0 ? Math.min((y / docH) * 100, 100) : 0;
      // Only commit state when changed to avoid re-renders.
      if (Math.abs(next - pctRef.current) >= 0.1) {
        pctRef.current = next;
        setPct(next);
      }
    };

    const onScroll = () => {
      if (rafRef.current != null) return;
      rafRef.current = requestAnimationFrame(compute);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    // Recompute shortly after load too — lazy content can change doc height.
    const t = setTimeout(compute, 600);
    compute();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      clearTimeout(t);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[2px] bg-transparent" aria-hidden="true">
      <div
        className="h-full bg-gradient-to-r from-[#ED102C] via-[#ff4764] to-[#ffffff] shadow-[0_0_14px_rgba(237,16,44,0.9)]"
        style={{ width: `${pct}%`, transition: "width 0.12s linear" }}
      />
    </div>
  );
}
