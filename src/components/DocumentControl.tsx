"use client";

import React from "react";
import { Download, Printer, FileCheck2 } from "lucide-react";

export interface DocMeta {
  documentId: string;
  title: string;
  version: string;
  effectiveDate: string;
  reviewDate: string;
  owner: string;
  approver: string;
  locations: string;
  status: string;
  classification: string;
  lastUpdated: string;
  reviewFrequency: string;
  contact: string;
}

/**
 * Reusable document-control header for every public policy page.
 * Generates content dynamically by current date/time, exposes a
 * print/download fast-path, and keeps a consistent audit block.
 */
export default function DocumentControl({ meta }: { meta: DocMeta }) {
  const now = new Date();
  const generatedStamp = now.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const handlePrint = () => {
    if (typeof window !== "undefined") window.print();
  };

  const handleDownload = () => {
    const safeTitle = meta.title.replace(/\s+/g, "_").toLowerCase();
    handlePrint();
    // Fallback note printed on the page for offline PDF export.
    void safeTitle;
  };

  const rows: [string, string][] = [
    ["Document ID", meta.documentId],
    ["Version", meta.version],
    ["Effective Date", meta.effectiveDate],
    ["Review Date", meta.reviewDate],
    ["Document Owner", meta.owner],
    ["Approved By", meta.approver],
    ["Applicable Locations", meta.locations],
    ["Status", meta.status],
    ["Classification", meta.classification],
    ["Last Updated", meta.lastUpdated],
    ["Review Frequency", meta.reviewFrequency],
  ];

  return (
    <div className="card-glass mb-6 overflow-hidden rounded-2xl print:shadow-none">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 bg-[#08080b]/60 p-6">
        <div>
          <span className="font-mono-code block text-[10px] uppercase tracking-[0.22em] text-[#ED102C]">
            ANANTA INFRATECH SOLUTIONS · AEVORA Technologies
          </span>
          <h2 className="font-heading mt-1.5 text-2xl font-extrabold text-white">{meta.title}</h2>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#ED102C]/40 bg-[#ED102C]/10 px-4 py-2 text-xs font-semibold text-[#ff4764] transition hover:bg-[#ED102C]/20 no-print"
          >
            <Printer className="h-3.5 w-3.5" /> Print / Save PDF
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white transition hover:border-[#ED102C] no-print"
          >
            <Download className="h-3.5 w-3.5" /> Download
          </button>
        </div>
      </div>

      <div className="p-6">
        <div className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-3 border-b border-white/5 pb-1.5">
              <span className="font-mono-code text-[10px] uppercase tracking-wider text-zinc-500">{k}</span>
              <span className="text-right text-xs font-medium text-zinc-200">{v}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-[11px] text-zinc-500">
          <span className="flex items-center gap-1.5">
            <FileCheck2 className="h-3.5 w-3.5 text-[#ED102C]" />
            Generated dynamically · {generatedStamp}
          </span>
          <span className="font-mono-code">
            Questions? {meta.contact}
          </span>
        </div>
      </div>

      {/* Version history footer */}
      <div className="border-t border-white/10 bg-[#08080b]/40 p-6">
        <h3 className="font-heading mb-3 text-sm font-semibold text-white">Version History</h3>
        <table className="w-full min-w-[420px] text-left text-xs">
          <thead>
            <tr className="text-zinc-500">
              <th className="pb-2 font-mono-code uppercase tracking-wider">Version</th>
              <th className="pb-2 font-mono-code uppercase tracking-wider">Date</th>
              <th className="pb-2 font-mono-code uppercase tracking-wider">Change</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            <tr>
              <td className="py-2 text-[#ff4764]">1.0</td>
              <td className="py-2 text-zinc-300">{meta.lastUpdated}</td>
              <td className="py-2 text-zinc-400">Initial draft issued for review &amp; implementation.</td>
            </tr>
          </tbody>
        </table>
        <p className="mt-3 text-[11px] text-zinc-500">
          <strong className="text-zinc-400">Note:</strong> This is a public summary document. The full
          controlled version is maintained in AEVORA's internal ISO documentation repository and is available
          to auditors on request.
        </p>
      </div>
    </div>
  );
}
