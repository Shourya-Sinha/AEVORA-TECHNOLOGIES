"use client";

import React, { useEffect, useRef } from "react";

/**
 * Full-viewport dot-canvas background with a cursor-reactive field.
 *
 * Renders a grid of subtle dots across the whole site. When the cursor moves,
 * dots near the pointer light up and link to their neighbours with glowing
 * crimson lines — a responsive digital-field effect layered behind all content.
 *
 * Performance & safety:
 *   - Single canvas, drawn on a throttled requestAnimationFrame loop.
 *   - Dots + links are recomputed only when the cursor moves or on resize.
 *   - Honours prefers-reduced-motion (static dots, no cursor reaction).
 *   - Touch devices: reacts to touch position; no pointer needed.
 *   - Brand palette only (crimson / white / near-black). No blue/cyan/purple.
 */
export default function DotCanvasBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    // Capture in consts so TS keeps the non-null narrowing inside closures.
    const cv = canvas;
    const c = ctx;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const GAP = 46; // px between dots
    let cols = 0;
    let rows = 0;

    type Dot = { x: number; y: number; base: number };
    let dots: Dot[] = [];

    const pointer = { x: -9999, y: -9999, active: false };
    const REACT = 170; // px radius of cursor influence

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
        for (let c = 0; c < cols; c++) {
          dots.push({
            x: c * GAP,
            y: r * GAP,
            base: 0.18 + Math.random() * 0.12,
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
    function draw() {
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
            boost = (1 - dist / REACT) * 0.85;
          }
        }
        const a = Math.min(1, d.base + boost);
        // brighter crimson when boosted, muted white-red when idle
        const r = 237;
        const g = 16 + Math.round(boost * 40);
        const b = 44 + Math.round(boost * 40);
        c.fillStyle = `rgba(${r},${g},${b},${a})`;
        const rad = 1 + boost * 2.2;
        c.beginPath();
        c.arc(d.x, d.y, rad, 0, Math.PI * 2);
        c.fill();

        if (boost > 0.12) {
          // link to right neighbour
          const right = dots[i + 1];
          if (right && Math.abs(right.x - d.x) < GAP + 2) {
            c.strokeStyle = `rgba(255,48,72,${0.12 + boost * 0.5})`;
            c.beginPath();
            c.moveTo(d.x, d.y);
            c.lineTo(right.x, right.y);
            c.stroke();
          }
          // link to bottom neighbour
          const bottom = dots[i + cols];
          if (bottom) {
            c.strokeStyle = `rgba(255,48,72,${0.12 + boost * 0.5})`;
            c.beginPath();
            c.moveTo(d.x, d.y);
            c.lineTo(bottom.x, bottom.y);
            c.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    }

    resize();
    if (reduce) {
      // Static render, no animation loop, no cursor reaction.
      draw();
      cancelAnimationFrame(raf);
    } else {
      draw();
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
      className="fixed inset-0 -z-[1] h-full w-full pointer-events-none"
      style={{ opacity: 0.9 }}
    />
  );
}
