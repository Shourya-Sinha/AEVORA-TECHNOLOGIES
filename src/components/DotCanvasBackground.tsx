"use client";

import React, { useEffect, useRef } from "react";

/**
 * Full-viewport dot-canvas background with a cursor-reactive field — visible
 * across the WHOLE site.
 *
 * Renders a grid of clearly-visible dots across the entire viewport. When the
 * cursor moves, dots near the pointer brighten, grow, and link to their
 * neighbours with glowing crimson lines — a responsive digital-field effect
 * layered behind all content.
 *
 * Designed to be unmistakably present (not a faint decoration):
 *   - Dots have a solid base opacity and a gentle idle pulse so they are
 *     always visibly "there".
 *   - The cursor effect is bold: a wide influence radius, full brightening,
 *     larger dots, and thick glowing links.
 *
 * Performance & safety:
 *   - Single canvas, drawn on a single requestAnimationFrame loop.
 *   - Honours prefers-reduced-motion (static dots, no cursor reaction, no
 *     animation loop).
 *   - Touch devices: reacts to touch position.
 *   - Brand palette only (crimson / white / near-black). No blue/cyan/purple.
 */
export default function DotCanvasBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cv = canvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const c = ctx;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const GAP = 44; // px between dots
    let cols = 0;
    let rows = 0;

    type Dot = { x: number; y: number; base: number; pulse: number };
    let dots: Dot[] = [];

    const pointer = { x: -9999, y: -9999, active: false };
    const REACT = 220; // px radius of cursor influence (bold)

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.floor(w * dpr);
      cv.height = Math.floor(h * dpr);
      cv.style.width = `${w}px`;
      cv.style.height = `${h}px`;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / GAP) + 1;
      rows = Math.ceil(h / GAP) + 1;
      dots = [];
      for (let r = 0; r < rows; r++) {
        for (let c2 = 0; c2 < cols; c2++) {
          dots.push({
            x: c2 * GAP,
            y: r * GAP,
            base: 0.16 + Math.random() * 0.12, // restrained idle visibility
            pulse: Math.random() * Math.PI * 2,
          });
        }
      }
    }

    function onMove(e: MouseEvent) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    }
    function onLeave() {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    }
    function onTouch(e: TouchEvent) {
      if (e.touches.length) {
        pointer.x = e.touches[0].clientX;
        pointer.y = e.touches[0].clientY;
        pointer.active = true;
      }
    }

    let raf = 0;
    let t0 = performance.now();
    function draw(now: number) {
      const t = (now - t0) / 1000;
      c.clearRect(0, 0, w, h);

      // Dots + links
      c.lineWidth = 1;
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let boost = 0;
        if (pointer.active) {
          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < REACT) {
            boost = (1 - dist / REACT) * 1.0; // full brightening
          }
        }
        // gentle idle pulse so dots are visibly alive even without the cursor
        const pulse = 0.85 + 0.15 * Math.sin(t * 1.6 + d.pulse);
        const a = Math.min(1, (d.base + boost) * pulse);
        const r = 237;
        const g = 16 + Math.round(boost * 60);
        const b = 44 + Math.round(boost * 60);
        c.fillStyle = `rgba(${r},${g},${b},${a})`;
        const rad = 1.05 + boost * 2.8; // expand clearly near the pointer
        c.beginPath();
        c.arc(d.x, d.y, rad, 0, Math.PI * 2);
        c.fill();

        if (boost > 0.12) {
          // link to right neighbour
          const right = dots[i + 1];
          if (right && Math.abs(right.x - d.x) < GAP + 2) {
            c.strokeStyle = `rgba(255,48,72,${0.3 + boost * 0.65})`;
            c.lineWidth = 1.2 + boost * 1.6;
            c.beginPath();
            c.moveTo(d.x, d.y);
            c.lineTo(right.x, right.y);
            c.stroke();
          }
          // link to bottom neighbour
          const bottom = dots[i + cols];
          if (bottom) {
            c.strokeStyle = `rgba(255,48,72,${0.3 + boost * 0.65})`;
            c.lineWidth = 1.2 + boost * 1.6;
            c.beginPath();
            c.moveTo(d.x, d.y);
            c.lineTo(bottom.x, bottom.y);
            c.stroke();
          }
        }
      }
      // reset lineWidth for next frame (link drawing above may have changed it)
      c.lineWidth = 1;
      raf = requestAnimationFrame(draw);
    }

    resize();
    if (reduce) {
      // Static render, no animation loop, no cursor reaction.
      draw(performance.now());
      cancelAnimationFrame(raf);
    } else {
      raf = requestAnimationFrame(draw);
      window.addEventListener("mousemove", onMove, { passive: true });
      window.addEventListener("mouseout", onLeave);
      window.addEventListener("touchmove", onTouch, { passive: true });
      window.addEventListener("resize", resize);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseout", onLeave);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[1] h-full w-full pointer-events-none"
      style={{ opacity: 1 }}
    />
  );
}
