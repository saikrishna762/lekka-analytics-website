"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Gift, SlidersHorizontal, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

interface GoalOption {
  id: string;
  label: string;
  recommendedTier: string;
  offerLabel: string;
  focusTag: string;
  deliverables: string[];
  serviceParam: string;
}

const GOAL_OPTIONS: GoalOption[] = [
  {
    id: "excel-automation",
    label: "Automate Manual Excel Reporting",
    recommendedTier: "Automation & Dashboards (Flagship)",
    offerLabel: "Christmas Offer • Up to 50% Off",
    focusTag: "Excel / SQL",
    serviceParam: "Automation & Dashboards",
    deliverables: [
      "Consolidate multiple Excel/CSV exports into one clean workflow",
      "Same formulas, formatting, and KPI calculations every cycle",
      "Automated recurring summary tables ready for leadership",
    ],
  },
  {
    id: "bi-dashboards",
    label: "Executive Power BI / Tableau Dashboards",
    recommendedTier: "Automation & Dashboards",
    offerLabel: "Christmas Offer • Up to 50% Off",
    focusTag: "Power BI / Tableau",
    serviceParam: "Business Intelligence and Reporting",
    deliverables: [
      "Interactive KPI scorecards for sales, profit, and operations",
      "Star schema data model with clean DAX / LOD calculations",
      "Role-based Row-Level Security (RLS) where team access differs",
    ],
  },
  {
    id: "customer-funnel",
    label: "Customer & Funnel Conversion Analysis",
    recommendedTier: "Business Analytics",
    offerLabel: "Christmas Offer • Up to 50% Off",
    focusTag: "Funnel & RFM",
    serviceParam: "Funnel Analysis and Conversion Optimization",
    deliverables: [
      "Step-by-step drop-off diagnostics across product view, cart & checkout",
      "Repeat-purchase & high-value customer segmentation (RFM)",
      "Plain-language action plan highlighting highest-impact fixes",
    ],
  },
  {
    id: "basic-kpi",
    label: "Clean Up & Structure One Defined Report",
    recommendedTier: "Basic Reporting",
    offerLabel: "Christmas Offer • Up to 50% Off",
    focusTag: "KPI Cleanup",
    serviceParam: "Basic Reporting",
    deliverables: [
      "Structured Excel KPI summary built from your existing files",
      "Fix broken formulas, duplicate rows, and inconsistent dates",
      "Clear walkthrough so your team can update it effortlessly",
    ],
  },
  {
    id: "ai-rag",
    label: "Generative AI, RAG & Workflow Automation",
    recommendedTier: "Custom AI & Cloud Solution",
    offerLabel: "Seasonal Offer • Free Audit",
    focusTag: "Gemini RAG",
    serviceParam: "Generative AI and RAG Solutions",
    deliverables: [
      "Grounded Gemini RAG assistant over your SOPs or product catalog",
      "Zero client-side API key exposure using Cloudflare Workers",
      "Automated lead capture or internal triage into Supabase/CRM",
    ],
  },
];

export function ReportingAuditCalculator() {
  const [selectedId, setSelectedId] = useState<string>(GOAL_OPTIONS[0].id);
  const current =
    GOAL_OPTIONS.find((g) => g.id === selectedId) ?? GOAL_OPTIONS[0];

  return (
    <Card className="p-6 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Goal Selector */}
        <div className="lg:col-span-6">
          <Badge variant="accent" className="mb-3">
            <SlidersHorizontal className="h-3.5 w-3.5 text-blue-700" />
            Interactive Scope Planner
          </Badge>
          <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Match Your Business Goal — Claim Up to 50% Off This Christmas
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            Select the challenge slowing your team down most right now to view
            the recommended Lekka Analytics workflow and seasonal offer.
          </p>

          <div className="mt-6 space-y-2.5">
            {GOAL_OPTIONS.map((opt) => {
              const active = opt.id === selectedId;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedId(opt.id)}
                  className={`flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? "border-emerald-600 bg-emerald-50/80 text-slate-950 shadow-xs"
                      : "border-slate-200 bg-slate-50/60 text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  <span>{opt.label}</span>
                  <span className="shrink-0 font-mono text-xs font-semibold text-emerald-700">
                    {opt.focusTag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Instant Scope Recommendation (Midnight Slate Contrast Card) */}
        <div className="executive-dark-panel flex flex-col justify-between rounded-xl p-6 text-slate-100 lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                    Recommended Path
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-white">
                    {current.recommendedTier}
                  </h3>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/35 bg-emerald-950/60 px-3 py-1 font-mono text-xs font-semibold text-emerald-300">
                    <Gift className="h-3.5 w-3.5" />
                    {current.offerLabel}
                  </span>
                  <p className="mt-1.5 font-mono text-[11px] text-slate-300">
                    Tailored scope agreed upfront
                  </p>
                </div>
              </div>

              <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                What You Receive
              </p>
              <ul className="mt-3 space-y-3">
                {current.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 border-t border-slate-800 pt-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="flex items-center gap-1.5 text-xs text-slate-400">
                <Sparkles className="h-3.5 w-3.5 text-sky-400" />
                Free initial 20-min data audit included
              </span>
              <Button
                href={`/contact?service=${encodeURIComponent(current.serviceParam)}`}
                variant="primary"
                size="md"
              >
                Claim Offer &amp; Consult
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
