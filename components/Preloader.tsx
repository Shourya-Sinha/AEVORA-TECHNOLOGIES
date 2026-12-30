"use client";

import React, { useEffect, useMemo, useState } from "react";

const WORD1 = "AEVORA";
const WORD2 = "TECHNOLOGIES";
const SLOGAN = "Engineering digital systems built for scale.";
const DIRS = [
  { x: 0, y: -1 }, { x: 0, y: 1 }, { x: -1, y: 0 }, { x: 1, y: 0 },
  { x: -1, y: -1 }, { x: 1, y: -1 }, { x: -1, y: 1 }, { x: 1, y: 1 },
];
type Letter = { ch: string; x: string; y: string; r: string; delay: number };
type Phase = "zoom" | "assemble" | "slogan" | "loading" | "done";

export default function Preloader() {
  const [phase, setPhase] = useState<Phase>("zoom");
  const [pct, setPct] = useState(0);
  const [hidden, setHidden] = useState(false);

  const letters = useMemo(() => {
    const make = (word: string, offset: number, step: number): Letter[] =>
      [...word].map((ch, i) => {
        const n = i + offset;
        const dir = DIRS[n % DIRS.length];
        const distance = 62 + ((n * 13) % 28);
        return {
          ch,
          x: `${dir.x * distance}vw`,
          y: `${dir.y * distance}vh`,
          r: `${(n % 2 ? -1 : 1) * (12 + (n % 5) * 4)}deg`,
          delay: i * step,
        };
      });
    return {
      first: make(WORD1, 0, 0.085),
      second: make(WORD2, 8, 0.055).map((letter, i) => ({
        ...letter,
        delay: 0.55 + i * 0.055,
      })),
    };
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setPct(100);
      setPhase("done");
      const finish = window.setTimeout(() => setHidden(true), 250);
      return () => window.clearTimeout(finish);
    }

    // One monotonic timeline drives every stage. Progress completion, the
    // "done" phase and the exit are all derived from the same elapsed clock.
    const start = performance.now();
    const assembleAt = 1050;
    const sloganAt = 2850;
    const loadingAt = 3650;
    const loadingDuration = 2300;
    const exitAt = loadingAt + loadingDuration + 550;
    let raf = 0;
    let finished = false;

    const tick = (now: number) => {
      const elapsed = now - start;
      if (elapsed >= assembleAt && elapsed < sloganAt) setPhase("assemble");
      else if (elapsed >= sloganAt && elapsed < loadingAt) setPhase("slogan");
      else if (elapsed >= loadingAt && elapsed < exitAt) setPhase("loading");
      else if (elapsed >= exitAt) setPhase("done");

      const progress = Math.max(0, Math.min(1, (elapsed - loadingAt) / loadingDuration));
      setPct(Math.round(progress * 100));

      if (elapsed >= exitAt + 650) {
        finished = true;
        setHidden(true);
        return;
      }
      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => {
      if (!finished) window.cancelAnimationFrame(raf);
    };
  }, []);

  const assembled = phase !== "zoom";
  const showSlogan = phase === "slogan" || phase === "loading" || phase === "done";
  const showLoading = phase === "loading" || phase === "done";
  const renderWord = (items: Letter[], extraClass = "") => items.map((letter, i) => (
    <span
      key={`${extraClass}-${i}`}
      className={`char ${assembled ? "show" : ""}`}
      style={{
        "--x": letter.x,
        "--y": letter.y,
        "--z": "0px",
        "--r": letter.r,
        "--delay": `${letter.delay}s`,
      } as React.CSSProperties}
    >
      {letter.ch}
    </span>
  ));

  return (
    <div className={`preloader ${phase === "done" ? "exit" : ""} ${hidden ? "is-hidden" : ""}`} aria-hidden={hidden} role="status" aria-label="Loading AEVORA Technologies">
      <div className="grid" aria-hidden="true" />
      <div className="atmosphere" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
      <div className="stage">
        <div className="core" aria-hidden="true" />
        <div className="orbit one" aria-hidden="true" />
        <div className="orbit two" aria-hidden="true" />
        <div className="orbit three" aria-hidden="true" />
        <div className="emblem" aria-hidden="true">A</div>
        <div className="brand">
          <div className="word primary">{renderWord(letters.first, "primary")}</div>
          <div className="word secondary">{renderWord(letters.second, "secondary")}</div>
          <div className={`slogan ${showSlogan ? "show" : ""}`}>{SLOGAN}</div>
          <div className={`energy ${showSlogan ? "show" : ""}`} aria-hidden="true" />
          <div className={`hud ${showLoading ? "show" : ""}`}>
            <div className="hud-status">SYSTEM INITIALIZATION</div>
            <div className="hud-percent">{pct}%</div>
            <div className="track"><div className="fill" style={{ width: `${pct}%` }} /></div>
          </div>
        </div>
      </div>
      <div className="system-caption">AEVORA TECHNOLOGIES · DIGITAL SYSTEMS ONLINE</div>
    </div>
  );
}
