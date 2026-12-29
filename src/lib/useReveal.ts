"use client";

import { useEffect, useRef } from "react";

/**
 * Attaches an IntersectionObserver to an element and toggles the
 * `is-visible` class when it enters the viewport. Supports a one-shot
 * reveal by default. Respects reduced-motion (shows immediately).
 *
 * ROBUST: if the element is already in the viewport on mount, it reveals
 * immediately without waiting for the observer to fire. A maximum-delay
 * safety net guarantees the element is revealed even if the observer never
 * triggers (e.g. hydration timing, SSR-hidden content, layout shifts), so
 * content never stays invisible.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options?: { threshold?: number; once?: boolean; rootMargin?: string; maxDelay?: number }
) {
  const ref = useRef<T>(null);
  const threshold = options?.threshold ?? 0.15;
  const once = options?.once ?? true;
  const rootMargin = options?.rootMargin ?? "0px 0px -10% 0px";
  const maxDelay = options?.maxDelay ?? 3500;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      el.classList.add("is-visible");
      return;
    }

    const reveal = () => el.classList.add("is-visible");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            entry.target.classList.remove("is-visible");
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(el);

    // If the element is already visible on mount, reveal now.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      reveal();
      if (once) observer.unobserve(el);
    }

    // Safety net: never leave content hidden if the observer never fires.
    const safety = window.setTimeout(() => {
      reveal();
      observer.disconnect();
    }, maxDelay);

    return () => {
      clearTimeout(safety);
      observer.disconnect();
    };
  }, [threshold, once, rootMargin, maxDelay]);

  return ref;
}
