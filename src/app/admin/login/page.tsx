"use client";

import React, { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock, ArrowRight, AlertCircle } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/admin";

  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Login failed.");
        setLoading(false);
        return;
      }
      router.push(next);
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080303] px-6">
      {/* brand corner geometry */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute -left-20 top-10 h-72 w-72 rotate-12 bg-[#ED102C]/20 blur-3xl" />
        <div className="absolute -right-20 bottom-10 h-80 w-80 -rotate-12 bg-[#A90016]/20 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="mb-8 text-center">
          <img src="/aevora-logo.png" alt="AEVORA Technologies" className="mx-auto h-16 w-auto" />
          <p className="mt-4 font-mono-code text-xs uppercase tracking-[0.3em] text-[#B9B0B0]">
            Admin Access
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="border border-[rgba(237,16,44,0.20)] bg-[#110606]/80 p-8 backdrop-blur-xl"
        >
          <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#807777]">
            Password
          </label>
          <div className="relative mb-6">
            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#807777]" />
            <input
              type="password"
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full rounded-md border border-[rgba(237,16,44,0.20)] bg-[#080303] py-3 pl-10 pr-3 text-sm text-white outline-none transition focus:border-[#ED102C] focus:ring-1 focus:ring-[#ED102C]"
            />
          </div>

          {error && (
            <div className="mb-4 flex items-center gap-2 rounded-md border border-[#ED102C]/40 bg-[#ED102C]/10 px-3 py-2 text-xs text-[#FF3048]">
              <AlertCircle className="h-4 w-4" />
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="group flex w-full items-center justify-center gap-2 rounded-md bg-[#ED102C] py-3 text-sm font-semibold text-white shadow-[0_0_30px_-6px_rgba(237,16,44,0.7)] transition hover:bg-[#FF3048] disabled:opacity-60"
          >
            {loading ? "Authenticating…" : "Unlock Dashboard"}
            {!loading && <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />}
          </button>
        </form>

        <p className="mt-6 text-center font-mono-code text-[10px] uppercase tracking-wider text-[#807777]">
          AEVORA Technologies · Authorized personnel only
        </p>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-[#080303]" />}>
      <LoginForm />
    </Suspense>
  );
}
