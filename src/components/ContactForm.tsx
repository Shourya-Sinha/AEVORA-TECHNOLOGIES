"use client";

import React, { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { ServiceItem } from "@/lib/types";

export default function ContactForm({
  services,
  defaultService = "",
}: {
  services: ServiceItem[];
  defaultService?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(defaultService || services[0]?.title || "Custom Software Development");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, phone, service, message }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Failed to send enquiry");
      setSuccess(true);
      setName("");
      setEmail("");
      setCompany("");
      setPhone("");
      setMessage("");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-white/10 bg-[#111116] p-7 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-400">Full Name *</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-white/15 bg-[#080303] px-4 py-3 text-sm text-white outline-none focus:border-[#ED102C]"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-400">Work Email *</label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-white/15 bg-[#080303] px-4 py-3 text-sm text-white outline-none focus:border-[#ED102C]"
          />
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-400">Company</label>
          <input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company name"
            className="w-full rounded-xl border border-white/15 bg-[#080303] px-4 py-3 text-sm text-white outline-none focus:border-[#ED102C]"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-zinc-400">Phone / WhatsApp</label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
            className="w-full rounded-xl border border-white/15 bg-[#080303] px-4 py-3 text-sm text-white outline-none focus:border-[#ED102C]"
          />
        </div>
      </div>

      <div className="mt-4">
        <label className="mb-1.5 block text-xs font-medium text-zinc-400">Service Needed</label>
        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="w-full rounded-xl border border-white/15 bg-[#080303] px-4 py-3 text-sm text-white outline-none focus:border-[#ED102C]"
        >
          {services.map((s) => (
            <option key={s.id} value={s.title}>
              {s.number} — {s.title}
            </option>
          ))}
          <option value="Multiple Services / Custom Bundle">Multiple Services / Custom Bundle</option>
        </select>
      </div>

      <div className="mt-4">
        <label className="mb-1.5 block text-xs font-medium text-zinc-400">Project Details</label>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your goals, timeline or existing systems..."
          className="w-full resize-y rounded-xl border border-white/15 bg-[#080303] px-4 py-3 text-sm text-white outline-none focus:border-[#ED102C]"
        />
      </div>

      {error && (
        <p className="mt-4 rounded-xl border border-[#ED102C]/40 bg-[#ED102C]/10 px-4 py-2.5 text-xs text-[#ff6b81]">
          {error}
        </p>
      )}
      {success && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          Enquiry saved! Our engineering lead will review it in the Admin Panel and respond within one business day.
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn-crimson mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {submitting ? "Sending..." : "Send Enquiry"}
      </button>
    </form>
  );
}
