"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Bot, Cloud, Database, LineChart, Layers } from "lucide-react";

const PIPELINE_NODES = [
  {
    step: "01",
    title: "Data Sources",
    subtitle: "Excel Files, Web Events, CRM, Storefront & SQL DBs",
    icon: Layers,
    accent: "bg-emerald-50 border-emerald-200 text-emerald-700",
  },
  {
    step: "02",
    title: "Cloud ELT & Snowflake",
    subtitle: "Python, SQL & Star Schema Data Modeling",
    icon: Database,
    accent: "bg-teal-50 border-teal-200 text-teal-700",
  },
  {
    step: "03",
    title: "BI & Behaviour Analytics",
    subtitle: "Power BI, Tableau, Funnels, Cohorts & Executive KPIs",
    icon: LineChart,
    accent: "bg-blue-50 border-blue-200 text-blue-700",
  },
  {
    step: "04",
    title: "RAG & AI Agents",
    subtitle: "Gemini API, Grounded Retrieval & Workflow Automation",
    icon: Bot,
    accent: "bg-slate-100 border-slate-300 text-slate-800",
  },
];

export function ArchitectureDiagram() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="glass-panel relative overflow-hidden rounded-xl p-6 sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-2.5">
          <Cloud className="h-4 w-4 text-emerald-700" />
          <span className="font-mono text-xs uppercase tracking-wider text-slate-700">
            Reference Data &amp; AI Decision Architecture
          </span>
        </div>
        <span className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-800">
          Modular • Governed • Cost-Efficient
        </span>
      </div>

      {/* 4 Stage Cards */}
      <div className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {PIPELINE_NODES.map((node, index) => {
          const Icon = node.icon;
          return (
            <motion.div
              key={node.step}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.24, delay: index * 0.03 }}
              className="relative flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-5 transition-colors hover:border-emerald-600/40"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border ${node.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    STAGE {node.step}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-slate-900">
                  {node.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {node.subtitle}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-2 border-t border-slate-200 pt-3">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                <span className="font-mono text-[11px] text-slate-600">
                  {index === 0 && "Automated Ingestion"}
                  {index === 1 && "Governed Warehouse"}
                  {index === 2 && "Actionable Metrics"}
                  {index === 3 && "Automated Decisions"}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Animated lineage track */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-900 px-4 py-3 text-slate-300">
        <svg
          viewBox="0 0 900 38"
          className="h-7 w-full"
          fill="none"
          aria-hidden="true"
        >
          <motion.path
            d="M20 19H880"
            stroke="url(#archLineLight)"
            strokeWidth="2"
            strokeDasharray="6 6"
            animate={
              shouldReduceMotion ? undefined : { strokeDashoffset: [0, -48] }
            }
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
          <circle cx="110" cy="19" r="5" fill="#10B981" />
          <circle cx="340" cy="19" r="5" fill="#14B8A6" />
          <circle cx="570" cy="19" r="5" fill="#3B82F6" />
          <circle cx="800" cy="19" r="5" fill="#38BDF8" />
          {!shouldReduceMotion && (
            <motion.circle
              cy="19"
              r="4"
              fill="#FFFFFF"
              animate={{ cx: [20, 880], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            />
          )}
          <defs>
            <linearGradient
              id="archLineLight"
              x1="20"
              y1="19"
              x2="880"
              y2="19"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#10B981" />
              <stop offset="0.5" stopColor="#0D9488" />
              <stop offset="1" stopColor="#2563EB" />
            </linearGradient>
          </defs>
        </svg>
        <p className="mt-1 text-center font-mono text-[11px] text-slate-300">
          End-to-end lineage: Raw spreadsheets &amp; telemetry → SQL / Python /
          Snowflake models → Executive BI &amp; Gemini RAG automation
        </p>
      </div>
    </div>
  );
}
