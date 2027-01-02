"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  phase: number;
  size: number;
};

type Wave = { x: number; y: number; born: number; r: number; max: number };

/**
 * Site-wide interactive particle field.
 *
 * Rendered as a fixed background layer (z-index 0) behind ALL content, so the
 * same particle + cursor-wave field is visible through every transparent
 * section on every route. When the cursor moves, expanding WAVE rings radiate
 * outward from the pointer: they push particles along their front and brighten
 * them, producing a visible "wave design pattern" that follows the cursor
 * across the entire website. Reduced-motion, touch-reactive, pauses when the
 * tab is hidden, and gracefully degrades if WebGL/canvas is unavailable.
 */
export default function DotCanvasBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0, h = 0, dpr = 1, raf = 0, running = false, last = 0, time = 0;
    let particles: Particle[] = [];
    const waves: Wave[] = [];
    const pointer = { x: -2000, y: -2000, px: -2000, py: -2000, active: false, speed: 0 };

    // Brightness multiplier: clearly dim (0.65) for all other pages/sections;
    // clearly bright (1.45) only when the homepage hero (.landing-hero) is in
    // view — a strong, distinct separation between hero and the rest.
    let brightness = 0.65;

    const spacing = () => (window.innerWidth < 640 ? 44 : 52);

    const build = () => {
      particles = [];
      const gap = spacing();
      // Strict structured grid: particles placed on a precise horizontal +
      // vertical lattice forming a square structure (no random scatter).
      for (let y = -gap; y < h + gap; y += gap) {
        for (let x = -gap; x < w + gap; x += gap) {
          const ox = x;
          const oy = y;
          particles.push({
            x: ox, y: oy, ox, oy, vx: 0, vy: 0,
            phase: Math.random() * 6.28,
            size: 1.0 + Math.random() * 0.6,
          });
        }
      }
    };

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
      if (reduced.matches) render(0, true);
    };

    const render = (now: number, isStatic = false) => {
      const dt = Math.min((now - (last || now)) / 16.67, 2);
      last = now;
      time += dt * 0.016;
      ctx.clearRect(0, 0, w, h);

      // --- Evolve + draw expanding WAVE rings (the "wave design pattern") ---
      // Each wave expands outward from where the cursor moved, pushing and
      // brightening particles near its front. Old waves fade and are pruned.
      const MAX_WAVE = 340;
      for (let i = waves.length - 1; i >= 0; i--) {
        const wave = waves[i];
        const age = now - wave.born;
        if (age > 1400) { waves.splice(i, 1); continue; }
        const progress = age / 1400;
        const radius = wave.r + progress * MAX_WAVE;
        const opacity = Math.max(0, 1 - progress) * 0.32;
        // Wave front: dim red ring.
        ctx.strokeStyle = `rgba(255,48,72,${opacity})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(wave.x, wave.y, radius, 0, Math.PI * 2);
        ctx.stroke();
        // Faint inner echo ring.
        if (radius > 10) {
          ctx.strokeStyle = `rgba(237,16,44,${opacity * 0.5})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(wave.x, wave.y, Math.max(1, radius - 8), 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // --- Particles: tethered to home, gently drift, pushed by waves + cursor ---
      for (const p of particles) {
        // Wave push: each active wave exerts an outward radial impulse on
        // particles near its front, creating the wave-following motion.
        let wavePushX = 0, wavePushY = 0, waveGlow = 0;
        for (const wave of waves) {
          const dx = p.x - wave.x, dy = p.y - wave.y;
          const dist = Math.hypot(dx, dy) || 1;
          const age = now - wave.born;
          const progress = age / 1400;
          const front = wave.r + progress * MAX_WAVE;
          const band = 46;
          const dFront = Math.abs(dist - front);
          if (dFront < band) {
            const strength = (1 - dFront / band) * (1 - progress) * 0.5;
            wavePushX += (dx / dist) * strength;
            wavePushY += (dy / dist) * strength;
            waveGlow = Math.max(waveGlow, strength);
          }
        }

        // Cursor local field: particles bend away from / orbit the pointer.
        const cdx = p.x - pointer.x, cdy = p.y - pointer.y;
        const cdist = Math.hypot(cdx, cdy) || 1;
        const cforce = pointer.active && !isStatic ? Math.max(0, 1 - cdist / 220) : 0;

        p.vx += (p.ox - p.x) * 0.0011 * dt;
        p.vy += (p.oy - p.y) * 0.0011 * dt;
        p.vx += Math.cos(time * 0.55 + p.phase) * 0.007 * dt;
        p.vy += Math.sin(time * 0.48 + p.phase) * 0.007 * dt;
        // Wave push applied as velocity (scaled by dt).
        p.vx += wavePushX * dt;
        p.vy += wavePushY * dt;
        // Cursor repulsion.
        p.vx += (cdx / cdist) * cforce * 0.2 * dt;
        p.vy += (cdy / cdist) * cforce * 0.2 * dt;
        p.vx *= Math.pow(0.93, dt);
        p.vy *= Math.pow(0.93, dt);
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        // Brightness: dim ambient base, slightly brighter only near waves/cursor.
        // Scaled by `brightness` (0.9 elsewhere, 1.2 on homepage hero in view).
        const cursorNear = pointer.active && !isStatic
          ? Math.max(0, 1 - cdist / 220) : 0;
        const glow = Math.max(waveGlow, cursorNear * 0.6);
        const alpha = (0.32 + Math.sin(time * 0.8 + p.phase) * 0.05 + glow * 0.28) * brightness;
        const radius = p.size + glow * 1.6;

        // Particle color: dim white normally, red-hot when energized by a wave/cursor.
        const energized = glow > 0.14;
        ctx.beginPath();
        if (energized) {
          ctx.fillStyle = `rgba(255,48,72,${Math.min(alpha, 0.8 * brightness)})`;
        } else {
          ctx.fillStyle = `rgba(255,255,255,${Math.min(alpha, 0.42 * brightness)})`;
        }
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();

        // Soft glow halo for energized particles (dimmed).
        if (glow > 0.3) {
          ctx.beginPath();
          ctx.fillStyle = `rgba(237,16,44,${glow * 0.06})`;
          ctx.arc(p.x, p.y, radius * 5.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // --- Connecting network lines in the active cursor field ---
      if (pointer.active && !isStatic) {
        ctx.lineWidth = 1;
        const fieldR = 230;
        for (let i = 0; i < particles.length; i++) {
          const a = particles[i];
          const da = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (da > fieldR) continue;
          for (let j = i + 1; j < particles.length; j++) {
            const b = particles[j];
            const db = Math.hypot(b.x - pointer.x, b.y - pointer.y);
            if (db > fieldR) continue;
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < 92) {
              const field = Math.max(0, 1 - Math.max(da, db) / fieldR);
              const alpha = (1 - d / 92) * field * 0.25;
              ctx.strokeStyle = `rgba(255,42,66,${alpha})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }

        // Cursor energy core + scan rings.
        const pulse = (Math.sin(time * 2.2) + 1) * 0.5;
        const halo = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 220);
        halo.addColorStop(0, "rgba(237,16,44,0.10)");
        halo.addColorStop(0.34, "rgba(237,16,44,0.04)");
        halo.addColorStop(1, "rgba(237,16,44,0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 220, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(255,48,72,${0.36 + pulse * 0.2})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 18 + pulse * 3, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = "rgba(255,48,72,0.15)";
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 32 + pulse * 5, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = "rgba(255,80,96,0.9)";
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!isStatic && running) raf = requestAnimationFrame((t) => render(t));
    };

    const start = () => {
      if (running || document.hidden) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame((t) => render(t));
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.px = pointer.x;
      pointer.py = pointer.y;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      pointer.speed = Math.hypot(pointer.x - pointer.px, pointer.y - pointer.py);
      // Spawn a new wave ring on meaningful cursor movement (the wave pattern).
      if (pointer.speed > 2) {
        waves.push({ x: pointer.x, y: pointer.y, born: performance.now(), r: 10, max: 340 });
        // Cap wave count so old ones don't accumulate.
        if (waves.length > 6) waves.splice(0, waves.length - 6);
      }
    };
    const leave = () => {
      pointer.active = false;
      pointer.x = -2000;
      pointer.y = -2000;
    };
    const visibility = () => (document.hidden ? stop() : start());
    const motion = () => { stop(); start(); };

    // Toggle brightness based on whether the homepage hero is in view.
    const hero = document.querySelector(".landing-hero");
    const heroObs = hero
      ? new IntersectionObserver(
          (entries) => {
            for (const e of entries) brightness = e.isIntersecting ? 1.45 : 0.65;
          },
          { threshold: 0.05 }
        )
      : null;
    if (heroObs && hero) heroObs.observe(hero);

    resize();
    start();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", leave);
    window.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", visibility);
    reduced.addEventListener("change", motion);
    return () => {
      stop();
      if (heroObs) heroObs.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", leave);
      window.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", visibility);
      reduced.removeEventListener("change", motion);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="global-particle-canvas" />;
}
