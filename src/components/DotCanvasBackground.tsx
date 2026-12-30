"use client";

import React, { useEffect, useRef } from "react";

/**
 * Whole-site background: a field of WHITE particles with a cursor-reactive
 * "drops wave" effect.
 *
 * - A grid of soft white particles drifts gently across the full viewport.
 * - When the cursor moves, a "drop" ripple spawns at the pointer and
 *   expands outward like a raindrop on water — an expanding white wave
 *   ring. Multiple drops chain as the cursor moves.
 * - Particles near a ripple are pushed outward by the wave and brighten, so
 *   the field visibly ripples with the cursor.
 *
 * Safety:
 *   - Single canvas, one requestAnimationFrame loop.
 *   - Ripples are capped; particles return to their base positions.
 *   - Honours prefers-reduced-motion (static white particles, no waves).
 *   - Touch devices spawn drops on touch.
 *   - White particles only (as requested); faint brand-red glow on waves.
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
    const GAP = 40; // px between particles
    let cols = 0;
    let rows = 0;

    type Particle = {
      x: number; y: number; baseX: number; baseY: number;
      r: number; phase: number; vx: number; vy: number;
    };
    let particles: Particle[] = [];

    type Ripple = { x: number; y: number; r: number; maxR: number; alpha: number };
    let ripples: Ripple[] = [];

    const pointer = { x: -9999, y: -9999, active: false };
    const lastSpawn = { x: -9999, y: -9999, t: 0 };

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
      particles = [];
      for (let r = 0; r < rows; r++) {
        for (let col = 0; col < cols; col++) {
          const x = col * GAP;
          const y = r * GAP;
          particles.push({
            x, y, baseX: x, baseY: y,
            r: 1.1 + Math.random() * 1.4,
            phase: Math.random() * Math.PI * 2,
            vx: (Math.random() - 0.5) * 0.12,
            vy: (Math.random() - 0.5) * 0.12,
          });
        }
      }
    }

    function spawnRipple(x: number, y: number) {
      ripples.push({
        x, y,
        r: 2,
        maxR: 130 + Math.random() * 50,
        alpha: 0.75,
      });
      if (ripples.length > 40) ripples.shift();
    }

    function onMove(e: MouseEvent) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      const dx = e.clientX - lastSpawn.x;
      const dy = e.clientY - lastSpawn.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const now = performance.now();
      // Spawn a drop ripple as the cursor travels (distance- or time-gated).
      if (dist > 16 || now - lastSpawn.t > 70) {
        spawnRipple(e.clientX, e.clientY);
        lastSpawn.x = e.clientX;
        lastSpawn.y = e.clientY;
        lastSpawn.t = now;
      }
    }
    function onLeave() {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    }
    function onTouch(e: TouchEvent) {
      if (e.touches.length) {
        const t = e.touches[0];
        pointer.x = t.clientX;
        pointer.y = t.clientY;
        pointer.active = true;
        spawnRipple(t.clientX, t.clientY);
      }
    }

    let raf = 0;
    const t0 = performance.now();
    function draw(now: number) {
      const t = (now - t0) / 1000;
      c.clearRect(0, 0, w, h);

      // ---- Ripples: expanding "drop" waves ----
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 3.2;
        rp.alpha = Math.max(0, 0.75 * (1 - rp.r / rp.maxR));
        if (rp.r >= rp.maxR || rp.alpha <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        // outer wave ring
        c.strokeStyle = `rgba(255,255,255,${rp.alpha * 0.55})`;
        c.lineWidth = 1.4;
        c.beginPath();
        c.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        c.stroke();
        // inner, softer ring
        c.strokeStyle = `rgba(255,255,255,${rp.alpha * 0.22})`;
        c.lineWidth = 1;
        c.beginPath();
        c.arc(rp.x, rp.y, rp.r * 0.62, 0, Math.PI * 2);
        c.stroke();
        // faint brand-red glow at the leading edge
        c.strokeStyle = `rgba(237,16,44,${rp.alpha * 0.12})`;
        c.lineWidth = 2.2;
        c.beginPath();
        c.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        c.stroke();
      }

      // ---- Particles: drift + react to waves + cursor ----
      for (const p of particles) {
        // gentle drift, spring back toward base position
        p.x += p.vx;
        p.y += p.vy;
        if (Math.abs(p.x - p.baseX) > 1.5 || Math.abs(p.y - p.baseY) > 1.5) {
          p.vx += (p.baseX - p.x) * 0.02;
          p.vy += (p.baseY - p.y) * 0.02;
          p.vx *= 0.96;
          p.vy *= 0.96;
        }

        // cursor brightening
        const cdx = p.x - pointer.x;
        const cdy = p.y - pointer.y;
        const cd = Math.sqrt(cdx * cdx + cdy * cdy);
        let boost = 0;
        if (pointer.active && cd < 150) boost = 1 - cd / 150;

        // ripple displacement: push outward from each wave ring
        let dispX = 0;
        let dispY = 0;
        for (const rp of ripples) {
          const rdx = p.x - rp.x;
          const rdy = p.y - rp.y;
          const rd = Math.sqrt(rdx * rdx + rdy * rdy) || 0.0001;
          if (rd < rp.r + 28 && rd > rp.r - 28) {
            const force = (1 - Math.abs(rd - rp.r) / 28) * rp.alpha * 2.4;
            dispX += (rdx / rd) * force;
            dispY += (rdy / rd) * force;
          }
        }
        p.x += dispX;
        p.y += dispY;

        const pulse = 0.7 + 0.3 * Math.sin(t * 1.4 + p.phase);
        const a = Math.min(1, (0.5 + boost * 0.5) * pulse);
        const rad = p.r * (1 + boost * 1.7);
        c.fillStyle = `rgba(255,255,255,${a})`;
        c.beginPath();
        c.arc(p.x, p.y, rad, 0, Math.PI * 2);
        c.fill();
      }
      raf = requestAnimationFrame(draw);
    }

    resize();
    if (reduce) {
      // Static white particles, no waves, no animation loop.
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
      className="fixed inset-0 z-[-1] h-full w-full pointer-events-none"
      style={{ opacity: 1 }}
    />
  );
}
