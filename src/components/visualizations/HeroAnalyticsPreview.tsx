"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Activity, Bot, Database, Layers, ShieldCheck } from "lucide-react";

type WorkspaceTab = "bi" | "etl" | "ai";

const BI_TRACKS = [
  { label: "E-Commerce BI Platform", metric: "100K+ Txns", pct: 92, color: "from-emerald-400 to-teal-400" },
  { label: "Automated EDA Engine", metric: "500K Rows", pct: 86, color: "from-teal-400 to-cyan-400" },
  { label: "Warehouse Query Speedup", metric: "3× Faster", pct: 80, color: "from-sky-400 to-blue-500" },
  { label: "Prep Time Reduction", metric: "~50% Saved", pct: 74, color: "from-blue-500 to-indigo-400" },
];

const WEEKLY_INDEX_BARS = [
  { label: "W1", val: 54, rev: "2.70L" },
  { label: "W2", val: 65, rev: "3.01L" },
  { label: "W3", val: 78, rev: "3.27L" },
  { label: "W4", val: 92, rev: "3.52L" },
];

export function HeroAnalyticsPreview() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("bi");
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="executive-dark-panel relative overflow-hidden rounded-xl p-5 text-slate-100 sm:p-6">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 font-mono text-xs text-slate-400">
            lekka-analytics-studio
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/35 bg-emerald-950/60 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-emerald-300">
          <ShieldCheck className="h-3 w-3 text-emerald-400" />
          Proven Stack &amp; Deliverables
        </span>
      </div>

      {/* Mode tabs */}
      <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-lg border border-slate-800 bg-slate-950/80 p-1">
        {(
          [
            { id: "bi", label: "BI & Projects", icon: Activity },
            { id: "etl", label: "Excel & ETL", icon: Database },
            { id: "ai", label: "AI & RAG", icon: Bot },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center justify-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                active ? "text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="hero-preview-tab-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-md border border-emerald-500/40 bg-emerald-950/70"
                />
              )}
              <Icon className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Highlight Strip */}
      <div className="mt-4 grid grid-cols-3 gap-2.5">
        <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
          <p className="text-[11px] text-slate-400">Christmas Offer</p>
          <p className="mt-1 font-mono text-sm font-bold text-emerald-400">Up to 50% Off</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
          <p className="text-[11px] text-slate-400">Core BI Tools</p>
          <p className="mt-1 font-mono text-sm font-bold text-sky-300">Power BI / SQL</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
          <p className="text-[11px] text-slate-400">Consultation</p>
          <p className="mt-1 font-mono text-sm font-bold text-teal-300">Free Audit</p>
        </div>
      </div>

      {/* Dynamic Body */}
      <div className="mt-4 min-h-[214px] rounded-xl border border-slate-800 bg-[#050914] p-4">
        <AnimatePresence mode="wait">
          {activeTab === "bi" && (
            <motion.div
              key="tab-bi"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Delivered Project Benchmarks</span>
                <span className="font-mono text-emerald-400">Verified GitHub Work</span>
              </div>
              {BI_TRACKS.map((track, idx) => (
                <div key={track.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-200">{track.label}</span>
                    <span className="font-mono text-emerald-300">{track.metric}</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-900">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${track.pct}%` }}
                      transition={{
                        duration: 0.5,
                        delay: idx * 0.06,
                        ease: "easeOut",
                      }}
                      className={`h-full rounded-full bg-gradient-to-r ${track.color}`}
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === "etl" && (
            <motion.div
              key="tab-etl"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
                <span>Automated Weekly_Sales_Summary.xlsx Flow</span>
                <span className="font-mono text-sky-300">Illustrative View</span>
              </div>
              <div className="flex h-40 items-end justify-between gap-3 px-2 pt-3">
                {WEEKLY_INDEX_BARS.map((bar, idx) => (
                  <div
                    key={bar.label}
                    className="flex flex-1 flex-col items-center gap-1.5"
                  >
                    <span className="font-mono text-[11px] text-emerald-300">
                      ₹{bar.rev}
                    </span>
                    <div className="flex h-24 w-full items-end justify-center">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${bar.val}%` }}
                        transition={{ duration: 0.5, delay: idx * 0.06 }}
                        className="w-8 rounded-t-md bg-gradient-to-t from-emerald-600 via-teal-500 to-sky-400"
                      />
                    </div>
                    <span className="font-mono text-[11px] text-slate-400">
                      {bar.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "ai" && (
            <motion.div
              key="tab-ai"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-2.5 font-mono text-xs"
            >
              <div className="flex items-center justify-between font-sans text-xs text-slate-400">
                <span>Grounded RAG &amp; Agent Automation Architecture</span>
                <span className="font-mono text-emerald-400">Server-Side</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2.5">
                <span className="flex items-center gap-2 text-slate-200">
                  <Layers className="h-3.5 w-3.5 text-emerald-400" />
                  1. Index SOPs &amp; Product Catalogs
                </span>
                <span className="text-emerald-300">Vector Search</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2.5">
                <span className="flex items-center gap-2 text-slate-200">
                  <Bot className="h-3.5 w-3.5 text-sky-400" />
                  2. Gemini API via Cloudflare Worker
                </span>
                <span className="text-sky-300">Zero Key Leak</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2.5">
                <span className="text-slate-200">
                  3. Structured Lead Capture → Supabase
                </span>
                <span className="text-emerald-300">RLS Guarded</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
