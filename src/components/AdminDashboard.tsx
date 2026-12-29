"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Save,
  RotateCcw,
  Eye,
  Plus,
  Trash2,
  Database,
  CheckCircle2,
  ExternalLink,
  Inbox,
  Layers,
  Sparkles,
  Building2,
  Briefcase,
  MessageSquare,
  LogOut,
} from "lucide-react";
import { EnquiryItem, ServiceItem, SiteContent } from "@/lib/types";

type Tab = "brand" | "hero" | "stats" | "about" | "services" | "projects" | "enquiries";

export default function AdminDashboard({
  initialContent,
  initialSource,
  initialEnquiries,
}: {
  initialContent: SiteContent;
  initialSource: "mongodb" | "local";
  initialEnquiries: EnquiryItem[];
}) {
  const [content, setContent] = useState<SiteContent>(initialContent);
  const [source, setSource] = useState(initialSource);
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>(initialEnquiries);
  const [tab, setTab] = useState<Tab>("hero");
  const [showPreview, setShowPreview] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  function notify(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  }

  /** If a protected API returns 401, the session expired — go to login. */
  function handleAuth(res: Response): boolean {
    if (res.status === 401) {
      window.location.href = "/admin/login?next=/admin";
      return true;
    }
    return false;
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    window.location.href = "/admin/login";
  }

  useEffect(() => {
    fetch("/api/enquiries")
      .then((r) => {
        if (handleAuth(r)) return;
        return r.json();
      })
      .then((d) => {
        if (d?.ok && Array.isArray(d.enquiries)) setEnquiries(d.enquiries);
      })
      .catch(() => {});
  }, []);

  async function saveChanges() {
    setSaving(true);
    try {
      const res = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });
      if (handleAuth(res)) return;
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Save failed");
      setContent(data.content);
      setSource(data.source);
      notify(`Saved successfully to ${data.source === "mongodb" ? "MongoDB" : "Local Store"}!`);
    } catch (err) {
      notify("Error: " + (err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function resetDefaults() {
    if (!confirm("Reset all website content back to default seed data?")) return;
    setSaving(true);
    try {
      const res = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reset: true }),
      });
      if (handleAuth(res)) return;
      const data = await res.json();
      if (data.ok) {
        setContent(data.content);
        notify("Reset to default seed data.");
      }
    } finally {
      setSaving(false);
    }
  }

  function addService() {
    const num = String(content.services.length + 1).padStart(2, "0");
    const newSrv: ServiceItem = {
      id: "srv-" + Date.now().toString(36),
      number: num,
      title: "New IT Service",
      category: "Software",
      description: "Describe the deliverables, outcome and business value of this service.",
      features: ["Discovery & scoping", "Implementation", "Support & SLA"],
      price: "Custom quote",
    };
    setContent({ ...content, services: [newSrv, ...content.services] });
    notify("Added new service — edit details and click Save Changes.");
  }

  function updateService(id: string, patch: Partial<ServiceItem>) {
    setContent({
      ...content,
      services: content.services.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    });
  }

  function removeService(id: string) {
    setContent({ ...content, services: content.services.filter((s) => s.id !== id) });
  }

  function addProject() {
    setContent({
      ...content,
      projects: [
        {
          id: "prj-" + Date.now().toString(36),
          title: "New Case Study",
          category: "Web & Portals",
          badge: "WEB APP",
          metric: "2× faster",
          description: "Brief summary of the business problem and engineered solution.",
          stack: "Next.js · TypeScript · MongoDB",
        },
        ...content.projects,
      ],
    });
  }

  async function setEnquiryStatus(id: string, status: EnquiryItem["status"]) {
    const res = await fetch("/api/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (handleAuth(res)) return;
    if (res.ok) {
      setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
      notify(`Marked enquiry as ${status}`);
    }
  }

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "hero", label: "Hero", icon: <Sparkles className="h-4 w-4" /> },
    { id: "brand", label: "Brand & Contact", icon: <Building2 className="h-4 w-4" /> },
    { id: "stats", label: "Stats", icon: <Layers className="h-4 w-4" /> },
    { id: "about", label: "About", icon: <Building2 className="h-4 w-4" /> },
    { id: "services", label: `Services (${content.services.length})`, icon: <Briefcase className="h-4 w-4" /> },
    { id: "projects", label: `Work (${content.projects.length})`, icon: <MessageSquare className="h-4 w-4" /> },
    { id: "enquiries", label: `Enquiries (${enquiries.length})`, icon: <Inbox className="h-4 w-4" /> },
  ];

  const inputCls =
    "w-full rounded-xl border border-white/15 bg-[#080303] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#ED102C]";
  const labelCls = "mb-1 block text-xs font-medium text-zinc-400";

  return (
    <div className="min-h-screen bg-[#080303] text-white">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#08080b]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1520px] flex-wrap items-center justify-between gap-4 px-5 py-3.5">
          <div className="flex items-center gap-3">
            <img src="/aevora-logo.png" alt="AEVORA" className="h-8 w-auto rounded" />
            <div>
              <h1 className="font-heading text-sm font-bold tracking-wide text-white">
                AEVORA <span className="text-[#ED102C]">Admin CMS</span>
              </h1>
              <p className="font-mono-code flex items-center gap-1.5 text-[10px] text-zinc-400">
                <Database className="h-3 w-3 text-[#ED102C]" />
                {source === "mongodb" ? "Connected to MongoDB" : "Local JSON Store (set MONGODB_URI for MongoDB)"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowPreview((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:border-[#ED102C]"
            >
              <Eye className="h-3.5 w-3.5 text-[#ED102C]" />
              {showPreview ? "Hide Preview" : "Live Preview"}
            </button>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:border-[#ED102C]"
            >
              View Site <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={resetDefaults}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-xs font-semibold text-zinc-400 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#ED102C]/40 bg-[#ED102C]/10 px-3.5 py-2 text-xs font-semibold text-[#ED102C] hover:bg-[#ED102C]/20"
            >
              <LogOut className="h-3.5 w-3.5" /> Logout
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={saveChanges}
              className="btn-crimson inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold disabled:opacity-60"
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>
      </header>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-[#ED102C]/50 bg-[#140005] px-4 py-3 text-xs font-medium text-white shadow-2xl">
          <CheckCircle2 className="h-4 w-4 text-[#ED102C]" />
          {toast}
        </div>
      )}

      <div className="mx-auto max-w-[1520px] px-5 py-6">
        {/* Tabs */}
        <div className="mb-6 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                tab === t.id
                  ? "bg-[#ED102C] text-white shadow-[0_6px_20px_-6px_rgba(237,16,44,0.7)]"
                  : "border border-white/10 bg-[#111116] text-zinc-400 hover:text-white"
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>

        {/* Editor + Live Preview Split */}
        <div className={`grid gap-6 ${showPreview ? "lg:grid-cols-[1.05fr_0.95fr]" : "grid-cols-1"}`}>
          {/* EDITOR */}
          <div className="rounded-2xl border border-white/10 bg-[#111116] p-6">
            {tab === "hero" && (
              <div className="space-y-4">
                <h2 className="font-heading text-lg font-bold text-white">Edit Hero Section</h2>
                <div>
                  <label className={labelCls}>Top Badge</label>
                  <input
                    className={inputCls}
                    value={content.hero.badge}
                    onChange={(e) => setContent({ ...content, hero: { ...content.hero, badge: e.target.value } })}
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className={labelCls}>Title Start</label>
                    <input
                      className={inputCls}
                      value={content.hero.titleStart}
                      onChange={(e) => setContent({ ...content, hero: { ...content.hero, titleStart: e.target.value } })}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Crimson Highlight</label>
                    <input
                      className={inputCls}
                      value={content.hero.titleHighlight}
                      onChange={(e) =>
                        setContent({ ...content, hero: { ...content.hero, titleHighlight: e.target.value } })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Title End</label>
                    <input
                      className={inputCls}
                      value={content.hero.titleEnd}
                      onChange={(e) => setContent({ ...content, hero: { ...content.hero, titleEnd: e.target.value } })}
                    />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Subtitle</label>
                  <textarea
                    rows={4}
                    className={inputCls}
                    value={content.hero.subtitle}
                    onChange={(e) => setContent({ ...content, hero: { ...content.hero, subtitle: e.target.value } })}
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>Primary Button</label>
                    <input
                      className={inputCls}
                      value={content.hero.primaryCta}
                      onChange={(e) => setContent({ ...content, hero: { ...content.hero, primaryCta: e.target.value } })}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Secondary Button</label>
                    <input
                      className={inputCls}
                      value={content.hero.secondaryCta}
                      onChange={(e) =>
                        setContent({ ...content, hero: { ...content.hero, secondaryCta: e.target.value } })
                      }
                    />
                  </div>
                </div>
              </div>
            )}

            {tab === "brand" && (
              <div className="space-y-4">
                <h2 className="font-heading text-lg font-bold text-white">Brand &amp; Contact Details</h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>Company Name</label>
                    <input
                      className={inputCls}
                      value={content.brand.name}
                      onChange={(e) => setContent({ ...content, brand: { ...content.brand, name: e.target.value } })}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Tagline</label>
                    <input
                      className={inputCls}
                      value={content.brand.tagline}
                      onChange={(e) => setContent({ ...content, brand: { ...content.brand, tagline: e.target.value } })}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Parent Company</label>
                    <input
                      className={inputCls}
                      value={content.brand.parentCompany}
                      onChange={(e) =>
                        setContent({ ...content, brand: { ...content.brand, parentCompany: e.target.value } })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Parent URL</label>
                    <input
                      className={inputCls}
                      value={content.brand.parentUrl}
                      onChange={(e) =>
                        setContent({ ...content, brand: { ...content.brand, parentUrl: e.target.value } })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Public Email</label>
                    <input
                      className={inputCls}
                      value={content.brand.email}
                      onChange={(e) => setContent({ ...content, brand: { ...content.brand, email: e.target.value } })}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Location</label>
                    <input
                      className={inputCls}
                      value={content.brand.location}
                      onChange={(e) => setContent({ ...content, brand: { ...content.brand, location: e.target.value } })}
                    />
                  </div>
                </div>
              </div>
            )}

            {tab === "stats" && (
              <div className="space-y-4">
                <h2 className="font-heading text-lg font-bold text-white">Edit Homepage Stats</h2>
                {content.stats.map((st, idx) => (
                  <div key={idx} className="grid gap-3 rounded-xl border border-white/10 bg-[#08080b] p-4 sm:grid-cols-2">
                    <div>
                      <label className={labelCls}>Value</label>
                      <input
                        className={inputCls}
                        value={st.value}
                        onChange={(e) => {
                          const next = [...content.stats];
                          next[idx] = { ...next[idx], value: e.target.value };
                          setContent({ ...content, stats: next });
                        }}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Label</label>
                      <input
                        className={inputCls}
                        value={st.label}
                        onChange={(e) => {
                          const next = [...content.stats];
                          next[idx] = { ...next[idx], label: e.target.value };
                          setContent({ ...content, stats: next });
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === "about" && (
              <div className="space-y-4">
                <h2 className="font-heading text-lg font-bold text-white">Edit About Section</h2>
                <div>
                  <label className={labelCls}>Heading</label>
                  <input
                    className={inputCls}
                    value={content.about.heading}
                    onChange={(e) => setContent({ ...content, about: { ...content.about, heading: e.target.value } })}
                  />
                </div>
                <div>
                  <label className={labelCls}>Paragraph 1 (Parent Heritage)</label>
                  <textarea
                    rows={4}
                    className={inputCls}
                    value={content.about.paragraph1}
                    onChange={(e) =>
                      setContent({ ...content, about: { ...content.about, paragraph1: e.target.value } })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Paragraph 2 (AEVORA Mission)</label>
                  <textarea
                    rows={3}
                    className={inputCls}
                    value={content.about.paragraph2}
                    onChange={(e) =>
                      setContent({ ...content, about: { ...content.about, paragraph2: e.target.value } })
                    }
                  />
                </div>
              </div>
            )}

            {tab === "services" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-heading text-lg font-bold text-white">
                    Manage Services ({content.services.length})
                  </h2>
                  <button
                    type="button"
                    onClick={addService}
                    className="btn-crimson inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Service
                  </button>
                </div>

                <div className="max-h-[650px] space-y-3 overflow-y-auto pr-1">
                  {content.services.map((s) => (
                    <div key={s.id} className="rounded-xl border border-white/10 bg-[#08080b] p-4">
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="font-mono-code text-xs text-[#ED102C]">#{s.number} · {s.category}</span>
                        <button
                          type="button"
                          onClick={() => removeService(s.id)}
                          className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-[#ED102C]"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Remove
                        </button>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <input
                          className={inputCls}
                          value={s.title}
                          onChange={(e) => updateService(s.id, { title: e.target.value })}
                        />
                        <input
                          className={inputCls}
                          value={s.price}
                          onChange={(e) => updateService(s.id, { price: e.target.value })}
                        />
                      </div>
                      <textarea
                        rows={2}
                        className={`${inputCls} mt-3`}
                        value={s.description}
                        onChange={(e) => updateService(s.id, { description: e.target.value })}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "projects" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-heading text-lg font-bold text-white">Manage Case Studies</h2>
                  <button
                    type="button"
                    onClick={addProject}
                    className="btn-crimson inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Project
                  </button>
                </div>
                <div className="space-y-3">
                  {content.projects.map((p, idx) => (
                    <div key={p.id} className="rounded-xl border border-white/10 bg-[#08080b] p-4">
                      <div className="grid gap-3 sm:grid-cols-2">
                        <input
                          className={inputCls}
                          value={p.title}
                          onChange={(e) => {
                            const next = [...content.projects];
                            next[idx] = { ...next[idx], title: e.target.value };
                            setContent({ ...content, projects: next });
                          }}
                        />
                        <input
                          className={inputCls}
                          value={p.metric}
                          onChange={(e) => {
                            const next = [...content.projects];
                            next[idx] = { ...next[idx], metric: e.target.value };
                            setContent({ ...content, projects: next });
                          }}
                        />
                      </div>
                      <textarea
                        rows={2}
                        className={`${inputCls} mt-3`}
                        value={p.description}
                        onChange={(e) => {
                          const next = [...content.projects];
                          next[idx] = { ...next[idx], description: e.target.value };
                          setContent({ ...content, projects: next });
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "enquiries" && (
              <div className="space-y-4">
                <h2 className="font-heading text-lg font-bold text-white">Incoming Enquiries ({enquiries.length})</h2>
                {enquiries.length === 0 ? (
                  <p className="rounded-xl border border-white/10 bg-[#08080b] p-6 text-sm text-zinc-400">
                    No enquiries yet. Submit a test enquiry on <Link href="/contact" className="text-[#ED102C] underline">/contact</Link> and it will appear here instantly.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {enquiries.map((e) => (
                      <div key={e.id} className="rounded-xl border border-white/10 bg-[#08080b] p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <p className="font-heading text-sm font-bold text-white">{e.name}</p>
                            <p className="text-xs text-zinc-400">
                              {e.email} {e.company ? `· ${e.company}` : ""}
                            </p>
                          </div>
                          <select
                            value={e.status}
                            onChange={(ev) => setEnquiryStatus(e.id, ev.target.value as EnquiryItem["status"])}
                            className="rounded-lg border border-white/15 bg-[#111116] px-2.5 py-1 text-xs text-white"
                          >
                            <option value="new">New</option>
                            <option value="reviewed">Reviewed</option>
                            <option value="contacted">Contacted</option>
                          </select>
                        </div>
                        <p className="font-mono-code mt-2 text-[11px] text-[#ff2a4a]">Service: {e.service}</p>
                        {e.message && <p className="mt-1.5 text-xs text-zinc-300">{e.message}</p>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* LIVE PREVIEW PANEL */}
          {showPreview && (
            <div className="rounded-2xl border border-[#ED102C]/30 bg-[#080303] p-6 shadow-[0_0_60px_-28px_rgba(237,16,44,0.4)]">
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono-code flex items-center gap-2 text-xs text-[#ff2a4a]">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[#ED102C]" />
                  Live Preview (updates as you type)
                </span>
                <span className="font-mono-code text-[10px] text-zinc-500">Click Save Changes to publish</span>
              </div>

              <div className="rounded-xl border border-white/10 bg-gradient-to-br from-[#180005] via-[#07070b] to-[#080303] p-6">
                <div className="mb-4 flex items-center gap-2">
                  <img src="/aevora-logo.png" alt="Logo" className="h-6 w-auto rounded" />
                  <span className="font-heading text-xs font-extrabold tracking-widest">
                    {content.brand.name}
                    <span className="text-[#ED102C]">.</span> {content.brand.tagline}
                  </span>
                </div>

                <span className="mb-3 inline-block rounded-full border border-[#ED102C]/40 bg-[#ED102C]/10 px-3 py-1 text-[10px] text-rose-100">
                  {content.hero.badge}
                </span>

                <h3 className="font-heading text-2xl font-extrabold leading-tight text-white">
                  {content.hero.titleStart}{" "}
                  <span className="text-[#ED102C]">{content.hero.titleHighlight}</span>{" "}
                  {content.hero.titleEnd}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-zinc-400">{content.hero.subtitle}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="btn-crimson rounded-full px-4 py-1.5 text-[11px] font-semibold">
                    {content.hero.primaryCta}
                  </span>
                  <span className="rounded-full border border-white/15 px-4 py-1.5 text-[11px] text-white">
                    {content.hero.secondaryCta}
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-5 sm:grid-cols-4">
                  {content.stats.map((st, i) => (
                    <div key={i} className="rounded-lg border border-white/10 bg-black/40 p-2.5 text-center">
                      <p className="font-heading text-lg font-extrabold text-[#ED102C]">{st.value}</p>
                      <p className="text-[10px] text-zinc-400">{st.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="font-mono-code mb-2 text-[10px] uppercase tracking-wider text-zinc-500">
                    Top Services Preview ({content.services.length} total)
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {content.services.slice(0, 4).map((s) => (
                      <div key={s.id} className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
                        <p className="font-heading text-xs font-bold text-white">{s.title}</p>
                        <p className="font-mono-code mt-1 text-[10px] text-[#ff2a4a]">{s.price}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
