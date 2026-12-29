import React from "react";

/**
 * A set of lightweight inline SVG illustrations rendered with the
 * AEVORA obsidian + crimson palette. Used inside glassmorphism cards
 * to replace plain icon-only boxes with illustrative, techy visuals.
 */
export type IllustrationKind =
  | "software"
  | "mobile"
  | "cloud"
  | "ai"
  | "security"
  | "design"
  | "data"
  | "database"
  | "code"
  | "globe";

const STROKE = "rgba(237,16,44,0.85)";
const STROKE_SOFT = "rgba(255,255,255,0.18)";
const FILL = "rgba(237,16,44,0.10)";

export default function Illustration({
  kind,
  size = 120,
}: {
  kind: IllustrationKind;
  size?: number;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 120 120",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  } as const;

  const defs = (
    <defs>
      <linearGradient id={`g-${kind}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ED102C" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#ff3352" stopOpacity="0.25" />
      </linearGradient>
      <radialGradient id={`r-${kind}`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stopColor="#ED102C" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#ED102C" stopOpacity="0" />
      </radialGradient>
    </defs>
  );

  switch (kind) {
    case "software":
      return (
        <svg {...common}>
          {defs}
          <circle cx="60" cy="60" r="50" fill={`url(#r-${kind})`} />
          <rect x="30" y="34" width="60" height="48" rx="6" stroke={STROKE} strokeWidth="2" fill={FILL} />
          <path d="M44 50h32M44 60h32M44 70h20" stroke={STROKE_SOFT} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="90" cy="40" r="3" fill={STROKE} />
        </svg>
      );
    case "mobile":
      return (
        <svg {...common}>
          {defs}
          <circle cx="60" cy="60" r="50" fill={`url(#r-${kind})`} />
          <rect x="42" y="24" width="36" height="72" rx="8" stroke={STROKE} strokeWidth="2" fill={FILL} />
          <line x1="52" y1="34" x2="68" y2="34" stroke={STROKE_SOFT} strokeWidth="2.5" strokeLinecap="round" />
          <rect x="48" y="42" width="24" height="26" rx="3" stroke={STROKE_SOFT} strokeWidth="1.5" />
          <circle cx="60" cy="78" r="2.5" fill={STROKE} />
        </svg>
      );
    case "cloud":
      return (
        <svg {...common}>
          {defs}
          <circle cx="60" cy="60" r="50" fill={`url(#r-${kind})`} />
          <path
            d="M40 72a14 14 0 0 1 0-28 18 18 0 0 1 34 4 12 12 0 0 1-2 24Z"
            stroke={STROKE}
            strokeWidth="2"
            fill={FILL}
          />
          <path d="M52 60l6 6 12-14" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "ai":
      return (
        <svg {...common}>
          {defs}
          <circle cx="60" cy="60" r="50" fill={`url(#r-${kind})`} />
          <circle cx="60" cy="48" r="10" stroke={STROKE} strokeWidth="2" fill={FILL} />
          <path d="M60 58v8M52 72h16M56 68l-4 6M64 68l4 6" stroke={STROKE} strokeWidth="2" strokeLinecap="round" />
          <circle cx="42" cy="40" r="2" fill={STROKE} />
          <circle cx="78" cy="40" r="2" fill={STROKE} />
          <path d="M44 44l12 4M76 44l-12 4" stroke={STROKE_SOFT} strokeWidth="1.5" />
        </svg>
      );
    case "security":
      return (
        <svg {...common}>
          {defs}
          <circle cx="60" cy="60" r="50" fill={`url(#r-${kind})`} />
          <path d="M60 26l28 10v22c0 16-12 26-28 32-16-6-28-16-28-32V36Z" stroke={STROKE} strokeWidth="2" fill={FILL} />
          <path d="M52 60l7 7 13-14" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "design":
      return (
        <svg {...common}>
          {defs}
          <circle cx="60" cy="60" r="50" fill={`url(#r-${kind})`} />
          <rect x="32" y="32" width="32" height="32" rx="5" stroke={STROKE} strokeWidth="2" fill={FILL} />
          <circle cx="74" cy="68" r="16" stroke={STROKE_SOFT} strokeWidth="2" />
          <circle cx="74" cy="68" r="6" fill={STROKE} />
          <path d="M32 68h8M72 32v8" stroke={STROKE_SOFT} strokeWidth="2" />
        </svg>
      );
    case "data":
      return (
        <svg {...common}>
          {defs}
          <circle cx="60" cy="60" r="50" fill={`url(#r-${kind})`} />
          <ellipse cx="60" cy="40" rx="22" ry="8" stroke={STROKE} strokeWidth="2" fill={FILL} />
          <path d="M38 40v40c0 4.4 9.8 8 22 8s22-3.6 22-8V40" stroke={STROKE} strokeWidth="2" fill="none" />
          <path d="M38 60c0 4.4 9.8 8 22 8s22-3.6 22-8" stroke={STROKE_SOFT} strokeWidth="2" fill="none" />
        </svg>
      );
    case "database":
      return (
        <svg {...common}>
          {defs}
          <circle cx="60" cy="60" r="50" fill={`url(#r-${kind})`} />
          <ellipse cx="60" cy="38" rx="20" ry="7" stroke={STROKE} strokeWidth="2" fill={FILL} />
          <path d="M40 38v44c0 3.9 9 7 20 7s20-3.1 20-7V38" stroke={STROKE} strokeWidth="2" fill="none" />
          <path d="M40 56c0 3.9 9 7 20 7s20-3.1 20-7" stroke={STROKE_SOFT} strokeWidth="2" fill="none" />
        </svg>
      );
    case "code":
      return (
        <svg {...common}>
          {defs}
          <circle cx="60" cy="60" r="50" fill={`url(#r-${kind})`} />
          <path d="M44 46l-14 14 14 14M76 46l14 14-14 14M60 38v44" stroke={STROKE} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "globe":
      return (
        <svg {...common}>
          {defs}
          <circle cx="60" cy="60" r="30" stroke={STROKE} strokeWidth="2" fill={FILL} />
          <ellipse cx="60" cy="60" rx="14" ry="30" stroke={STROKE_SOFT} strokeWidth="1.5" />
          <path d="M30 60h60M60 30v60" stroke={STROKE_SOFT} strokeWidth="1.5" />
          <path d="M36 40c10 6 38 6 48 0M36 80c10-6 38-6 48 0" stroke={STROKE_SOFT} strokeWidth="1.5" fill="none" />
        </svg>
      );
    default:
      return null;
  }
}
