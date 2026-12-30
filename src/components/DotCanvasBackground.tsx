"use client";

import { useEffect, useRef } from "react";

type Particle = { x: number; y: number; ox: number; oy: number; vx: number; vy: number; phase: number; size: number };

export default function DotCanvasBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0, h = 0, dpr = 1, raf = 0, running = false, last = 0, time = 0;
    let particles: Particle[] = [];
    const pointer = { x: -2000, y: -2000, active: false };
    const spacing = () => window.innerWidth < 640 ? 62 : 76;
    const build = () => {
      particles = [];
      const gap = spacing();
      for (let y = -gap; y < h + gap; y += gap) for (let x = -gap; x < w + gap; x += gap) {
        const ox = x + (Math.random() - .5) * gap * .42;
        const oy = y + (Math.random() - .5) * gap * .42;
        particles.push({ x: ox, y: oy, ox, oy, vx: 0, vy: 0, phase: Math.random() * 6.28, size: .8 + Math.random() * .65 });
      }
    };
    const resize = () => {
      w = window.innerWidth; h = window.innerHeight; dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); build();
      if (reduced.matches) render(0, true);
    };
    const render = (now: number, isStatic = false) => {
      const dt = Math.min((now - (last || now)) / 16.67, 2); last = now; time += dt * .016;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        const dx = p.x - pointer.x, dy = p.y - pointer.y, dist = Math.hypot(dx, dy) || 1;
        const force = pointer.active && !isStatic ? Math.max(0, 1 - dist / 185) : 0;
        p.vx += (p.ox - p.x) * .0012 * dt + Math.cos(time * .5 + p.phase) * .006 * dt + (dx / dist) * force * .13 * dt;
        p.vy += (p.oy - p.y) * .0012 * dt + Math.sin(time * .42 + p.phase) * .006 * dt + (dy / dist) * force * .13 * dt;
        p.vx *= Math.pow(.94, dt); p.vy *= Math.pow(.94, dt); p.x += p.vx * dt; p.y += p.vy * dt;
      }
      if (pointer.active && !isStatic) {
        ctx.lineWidth = .7;
        for (let i = 0; i < particles.length; i++) {
          const a = particles[i], near = Math.max(0, 1 - Math.hypot(a.x - pointer.x, a.y - pointer.y) / 185);
          if (near <= 0) continue;
          for (let j = i + 1; j < particles.length; j++) {
            const b = particles[j], d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < 100) { ctx.strokeStyle = `rgba(237,16,44,${(1 - d / 100) * near * .24})`; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); }
          }
        }
      }
      for (const p of particles) {
        const near = pointer.active ? Math.max(0, 1 - Math.hypot(p.x - pointer.x, p.y - pointer.y) / 185) : 0;
        const alpha = .27 + Math.sin(time * .7 + p.phase) * .045 + near * .55;
        ctx.beginPath(); ctx.fillStyle = near > .08 ? `rgba(237,16,44,${alpha})` : `rgba(255,239,241,${alpha * .8})`;
        ctx.arc(p.x, p.y, p.size + near * 1.35, 0, Math.PI * 2); ctx.fill();
      }
      if (!isStatic && running) raf = requestAnimationFrame(t => render(t));
    };
    const start = () => { if (running || reduced.matches || document.hidden) return; running = true; last = 0; raf = requestAnimationFrame(t => render(t)); };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    const move = (e: PointerEvent) => { if (e.pointerType === "touch") return; pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true; };
    const leave = () => { pointer.active = false; pointer.x = -2000; pointer.y = -2000; };
    const visibility = () => document.hidden ? stop() : start();
    const motion = (e: MediaQueryListEvent) => { stop(); if (e.matches) render(0, true); else start(); };
    resize(); if (reduced.matches) render(0, true); else start();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", visibility);
    reduced.addEventListener("change", motion);
    return () => { stop(); window.removeEventListener("resize", resize); window.removeEventListener("pointermove", move); document.removeEventListener("pointerleave", leave); document.removeEventListener("visibilitychange", visibility); reduced.removeEventListener("change", motion); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="global-particle-canvas" />;
}
