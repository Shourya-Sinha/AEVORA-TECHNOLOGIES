import React from "react";
import { CheckCircle2 } from "lucide-react";

export interface PolicyBlock {
  h: string;
  p?: string;
  list?: string[];
}

/**
 * Renders a series of detailed, numbered policy sections with optional
 * bullet lists. Used by every public policy document for consistent
 * presentation of deep, real-world content.
 */
export default function PolicyBody({ blocks }: { blocks: PolicyBlock[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((b, idx) => (
        <article key={idx} className="card-glass rounded-2xl p-6 sm:p-7">
          <h2 className="font-heading mb-2.5 flex items-center gap-2.5 text-lg font-bold text-white">
            <span className="font-mono-code text-xs font-extrabold text-[#ED102C]">
              {String(idx + 1).padStart(2, "0")}
            </span>
            {b.h}
          </h2>
          {b.p && <p className="text-sm leading-relaxed text-zinc-400">{b.p}</p>}
          {b.list && (
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {b.list.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-zinc-300">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ED102C]" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </div>
  );
}
