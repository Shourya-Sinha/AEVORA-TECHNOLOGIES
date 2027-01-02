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
    const pointer = { x: -2000, y: -2000, px: -2000, py: -2000, active: false, speed: 0, waveX: -2000, waveY: -2000, waveAt: -10000 };
    const spacing = () => window.innerWidth < 640 ? 46 : 56;
    const build = () => {
      particles = [];
      const gap = spacing();
      for (let y = -gap; y < h + gap; y += gap) for (let x = -gap; x < w + gap; x += gap) {
        const ox = x + (Math.random() - .5) * gap * .5;
        const oy = y + (Math.random() - .5) * gap * .5;
        particles.push({ x: ox, y: oy, ox, oy, vx: 0, vy: 0, phase: Math.random() * 6.28, size: 1.15 + Math.random() * 1.05 });
      }
    };
    const resize = () => {
      w = window.innerWidth; h = window.innerHeight; dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); build();
      if (reduced.matches) render(0, true);
    };
    const render = (now: number, isStatic = false) => {
      const dt = Math.min((now - (last || now)) / 16.67, 2); last = now; time += dt * .016;
      ctx.clearRect(0, 0, w, h);

      // Each point is softly tethered to its home position, but bends around the live pointer.
      for (const p of particles) {
        const dx = p.x - pointer.x, dy = p.y - pointer.y, dist = Math.hypot(dx, dy) || 1;
        const force = pointer.active && !isStatic ? Math.max(0, 1 - dist / 230) : 0;
        p.vx += (p.ox - p.x) * .0011 * dt + Math.cos(time * .55 + p.phase) * .008 * dt + (dx / dist) * force * .22 * dt;
        p.vy += (p.oy - p.y) * .0011 * dt + Math.sin(time * .48 + p.phase) * .008 * dt + (dy / dist) * force * .22 * dt;
        p.vx *= Math.pow(.94, dt); p.vy *= Math.pow(.94, dt); p.x += p.vx * dt; p.y += p.vy * dt;
      }

      // Build a visible network only in the active cursor field.
      if (pointer.active && !isStatic) {
        ctx.lineWidth = 1;
        for (let i = 0; i < particles.length; i++) {
          const a = particles[i], da = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (da > 245) continue;
          for (let j = i + 1; j < particles.length; j++) {
            const b = particles[j], db = Math.hypot(b.x - pointer.x, b.y - pointer.y);
            if (db > 245) continue;
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < 94) {
              const field = Math.max(0, 1 - Math.max(da, db) / 245);
              const alpha = (1 - d / 94) * field * .52;
              ctx.strokeStyle = `rgba(255,42,66,${alpha})`;
              ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
            }
          }
        }
      }

      // A travelling ripple expands from the latest meaningful pointer movement.
      if (!isStatic && now - pointer.waveAt < 950) {
        const age = Math.max(0, now - pointer.waveAt);
        const radius = 12 + age * 0.34;
        const opacity = Math.max(0, 1 - age / 950) * 0.58;
        ctx.strokeStyle = `rgba(255,255,255,${opacity})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(pointer.waveX, pointer.waveY, radius, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = `rgba(255,48,72,${opacity * 0.8})`;
        ctx.beginPath(); ctx.arc(pointer.waveX, pointer.waveY, Math.max(1, radius - 7), 0, Math.PI * 2); ctx.stroke();
      }

      // The pointer itself has a soft red energy field, concentric scan rings and a moving core.
      if (pointer.active && !isStatic) {
        const pulse = (Math.sin(time * 2.2) + 1) * .5;
        const halo = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 245);
        halo.addColorStop(0, "rgba(237,16,44,0.19)");
        halo.addColorStop(.34, "rgba(237,16,44,0.075)");
        halo.addColorStop(1, "rgba(237,16,44,0)");
        ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(pointer.x, pointer.y, 245, 0, Math.PI * 2); ctx.fill();

        ctx.strokeStyle = `rgba(255,48,72,${.38 + pulse * .2})`;
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(pointer.x, pointer.y, 20 + pulse * 3, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = "rgba(255,48,72,0.16)";
        ctx.beginPath(); ctx.arc(pointer.x, pointer.y, 34 + pulse * 5, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = "rgba(255,48,72,0.28)";
        ctx.beginPath();
        ctx.moveTo(pointer.x - 43, pointer.y); ctx.lineTo(pointer.x - 27, pointer.y);
        ctx.moveTo(pointer.x + 27, pointer.y); ctx.lineTo(pointer.x + 43, pointer.y);
        ctx.moveTo(pointer.x, pointer.y - 43); ctx.lineTo(pointer.x, pointer.y - 27);
        ctx.moveTo(pointer.x, pointer.y + 27); ctx.lineTo(pointer.x, pointer.y + 43);
        ctx.stroke();
        ctx.fillStyle = "rgba(255,80,96,0.9)";
        ctx.beginPath(); ctx.arc(pointer.x, pointer.y, 2.2, 0, Math.PI * 2); ctx.fill();
      }

      for (const p of particles) {
        const near = pointer.active ? Math.max(0, 1 - Math.hypot(p.x - pointer.x, p.y - pointer.y) / 230) : 0;
        const alpha = .76 + Math.sin(time * .8 + p.phase) * .10 + near * .18;
        const radius = p.size + near * 1.8;
        ctx.beginPath();
        ctx.fillStyle = near > .08 ? `rgba(255,48,72,${Math.min(alpha, .95)})` : `rgba(255,255,255,${Math.min(alpha, .96)})`;
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2); ctx.fill();
        if (near > .38) {
          ctx.beginPath(); ctx.fillStyle = `rgba(237,16,44,${near * .13})`;
          ctx.arc(p.x, p.y, radius * 5.5, 0, Math.PI * 2); ctx.fill();
        }
      }
      if (!isStatic && running) raf = requestAnimationFrame(t => render(t));
    };
    const start = () => { if (running || document.hidden) return; running = true; last = 0; raf = requestAnimationFrame(t => render(t)); };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.px = pointer.x; pointer.py = pointer.y;
      pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true;
      pointer.speed = Math.hypot(pointer.x - pointer.px, pointer.y - pointer.py);
      if (pointer.speed > 2) { pointer.waveX = pointer.x; pointer.waveY = pointer.y; pointer.waveAt = performance.now(); }
    };
    const leave = () => { pointer.active = false; pointer.x = -2000; pointer.y = -2000; };
    const visibility = () => document.hidden ? stop() : start();
    const motion = (_e: MediaQueryListEvent) => { stop(); start(); };
    resize(); start();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", leave);
    window.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", visibility);
    reduced.addEventListener("change", motion);
    return () => {
      stop(); window.removeEventListener("resize", resize); window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", leave); window.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", visibility); reduced.removeEventListener("change", motion);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="global-particle-canvas" />;
}
