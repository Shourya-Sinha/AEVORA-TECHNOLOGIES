"use client";

import React, { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  homeX: number;
  homeY: number;
  phase: number;
  size: number;
};

const BRAND_RED = "237, 16, 44";
const WHITE = "245, 240, 240";

/**
 * A quiet, full-site particle universe.
 * Idle: restrained crimson/white points with slow ambient drift.
 * Pointer: a soft magnetic field nudges particles away from the cursor,
 * brightens nearby points and draws a temporary network between neighbours.
 */
export default function DotCanvasBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let raf = 0;
    let lastTime = 0;
    let running = false;
    let staticMode = motionQuery.matches;
    const pointer = { x: -1000, y: -1000, active: false };
    const CELL = 86;
    const POINTER_RADIUS = coarsePointer.matches ? 125 : 175;

    const random = (min: number, max: number) => min + Math.random() * (max - min);

    function createParticles() {
      const gap = width < 640 ? 76 : width < 1100 ? 68 : 60;
      const cols = Math.ceil(width / gap) + 1;
      const rows = Math.ceil(height / gap) + 1;
      particles = [];

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const homeX = col * gap + random(-gap * 0.22, gap * 0.22);
          const homeY = row * gap + random(-gap * 0.22, gap * 0.22);
          particles.push({
            x: homeX,
            y: homeY,
            homeX,
            homeY,
            vx: random(-0.12, 0.12),
            vy: random(-0.12, 0.12),
            phase: random(0, Math.PI * 2),
            size: random(0.75, 1.35),
          });
        }
      }
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.65);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
      if (staticMode) drawStatic();
    }

    function drawStatic() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.beginPath();
        ctx.fillStyle = `rgba(${BRAND_RED}, 0.22)`;
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function pointerMove(event: PointerEvent) {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    }

    function pointerLeave() {
      pointer.active = false;
      pointer.x = -1000;
      pointer.y = -1000;
    }

    function draw(now: number) {
      if (!running) return;
      const dt = Math.min((now - (lastTime || now)) / 16.67, 2);
      lastTime = now;
      const time = now * 0.001;
      ctx.clearRect(0, 0, width, height);

      // Spatial buckets keep neighbour lookups efficient on large screens.
      const buckets = new Map<string, number[]>();
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const key = `${Math.floor(p.x / CELL)},${Math.floor(p.y / CELL)}`;
        const bucket = buckets.get(key);
        if (bucket) bucket.push(i);
        else buckets.set(key, [i]);
      }

      // Soft magnetic repulsion and restrained ambient movement.
      for (const p of particles) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const distance = Math.sqrt(dx * dx + dy * dy) || 1;
        const influence = pointer.active ? Math.max(0, 1 - distance / POINTER_RADIUS) : 0;
        const force = influence * 0.105;

        p.vx += (p.homeX - p.x) * 0.00075 * dt;
        p.vy += (p.homeY - p.y) * 0.00075 * dt;
        p.vx += (Math.cos(time * 0.55 + p.phase) * 0.008) * dt;
        p.vy += (Math.sin(time * 0.48 + p.phase) * 0.008) * dt;

        if (influence > 0) {
          p.vx += (dx / distance) * force * dt;
          p.vy += (dy / distance) * force * dt;
        }

        p.vx *= Math.pow(0.965, dt);
        p.vy *= Math.pow(0.965, dt);
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }

      // Fine connections appear only in the cursor's active field.
      if (pointer.active) {
        ctx.lineWidth = 0.75;
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const pdx = p.x - pointer.x;
          const pdy = p.y - pointer.y;
          const pointerDistance = Math.sqrt(pdx * pdx + pdy * pdy);
          if (pointerDistance > POINTER_RADIUS * 1.12) continue;

          const cx = Math.floor(p.x / CELL);
          const cy = Math.floor(p.y / CELL);
          for (let ox = -1; ox <= 1; ox++) {
            for (let oy = -1; oy <= 1; oy++) {
              const neighbours = buckets.get(`${cx + ox},${cy + oy}`);
              if (!neighbours) continue;
              for (const j of neighbours) {
                if (j <= i) continue;
                const q = particles[j];
                const dx = p.x - q.x;
                const dy = p.y - q.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance > 108) continue;

                const nearPointer = Math.max(0, 1 - pointerDistance / POINTER_RADIUS);
                const lineAlpha = (1 - distance / 108) * nearPointer * 0.32;
                if (lineAlpha <= 0.012) continue;
                ctx.strokeStyle = `rgba(${BRAND_RED}, ${lineAlpha})`;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(q.x, q.y);
                ctx.stroke();
              }
            }
          }
        }
      }

      // Points remain subtle at rest and brighten smoothly around the cursor.
      for (const p of particles) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const proximity = pointer.active ? Math.max(0, 1 - distance / POINTER_RADIUS) : 0;
        const pulse = 0.78 + Math.sin(time * 0.65 + p.phase) * 0.08;
        const alpha = pulse + proximity * 0.56;
        const radius = p.size + proximity * 1.25;

        ctx.beginPath();
        ctx.fillStyle = `rgba(${proximity > 0.08 ? BRAND_RED : WHITE}, ${Math.min(alpha, 0.82)})`;
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();

        if (proximity > 0.35) {
          ctx.beginPath();
          ctx.fillStyle = `rgba(${BRAND_RED}, ${proximity * 0.09})`;
          ctx.arc(p.x, p.y, radius * 4.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      raf = window.requestAnimationFrame(draw);
    }

    function start() {
      if (running || staticMode) return;
      running = true;
      lastTime = 0;
      raf = window.requestAnimationFrame(draw);
    }

    function stop() {
      running = false;
      window.cancelAnimationFrame(raf);
    }

    function onVisibilityChange() {
      if (document.hidden) stop();
      else start();
    }

    function onMotionPreferenceChange(event: MediaQueryListEvent) {
      staticMode = event.matches;
      stop();
      if (staticMode) drawStatic();
      else start();
    }

    resize();
    if (!staticMode) start();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", pointerMove, { passive: true });
    window.addEventListener("pointerleave", pointerLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener("change", onMotionPreferenceChange);

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", pointerMove);
      window.removeEventListener("pointerleave", pointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onMotionPreferenceChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] h-full w-full"
      style={{ opacity: 1 }}
    />
  );
}
