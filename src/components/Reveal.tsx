"use client";

import React from "react";
import { useReveal } from "@/lib/useReveal";

/** Wraps children with a scroll-triggered reveal. Pass a variant for direction. */
export default function Reveal({
  children,
  variant = "up",
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  variant?: "up" | "left" | "right" | "clip";
  delay?: number;
  className?: string;
  as?: React.ElementType;
}) {
  const ref = useReveal<HTMLDivElement>();
  const variantClass =
    variant === "left" ? "reveal-left" : variant === "right" ? "reveal-right" : variant === "clip" ? "reveal-clip" : "reveal";
  return (
    <Tag
      ref={ref}
      className={`${variantClass} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
