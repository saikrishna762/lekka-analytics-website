"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileSpreadsheet,
  Info,
  LineChart,
  Sparkles,
  TrendingUp,
  Workflow,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

type DemoStage = "before" | "automate" | "insights";

const RAW_EXCEL_ROWS = [
  { file: "Orders_Feb_v2.xlsx", date: "02/07/26", orders: "590", rev: "301,000", note: "Duplicate rows & mixed date format" },
  { file: "Store_FINAL_copy.xlsx", date: "2026-02-14", orders: "640", rev: "₹3.27 L", note: "Manual currency text breaks SUM()" },
  { file: "POS_Export_raw.csv", date: "21-Feb", orders: "#N/A", rev: "352000", note: "Missing SKU lookup (#N/A formula error)" },
];

const WEEKLY_SUMMARY_ROWS = [
  { week: "Week 1", orders: 530, revenueLakh: 2.7, aov: "₹509", change: "–" },
  { week: "Week 2", orders: 590, revenueLakh: 3.01, aov: "₹510", change: "+11.5%" },
  { week: "Week 3", orders: 640, revenueLakh: 3.27, aov: "₹511", change: "+8.6%" },
  { week: "Week 4", orders: 690, revenueLakh: 3.52, aov: "₹510", change: "+7.6%" },
];

const BUSINESS_GROWTH_INSIGHTS = [
  {
    id: "velocity",
    title: "Spot Winning Momentum Early",
    metric: "Week 4: ₹3.52 lakh (690 orders)",
    howItHelps:
      "Automated weekly summaries immediately surface consistent growth (+11.5%, +8.6%, +7.6%) so founders know when to scale inventory and top-performing campaigns.",
  },
  {
    id: "repeat",
    title: "Focus on Your Most Valuable Customers",
    metric: "15% of customers → 40% of revenue",
    howItHelps:
      "Customer segmentation identifies repeat buyers (4+ orders) driving disproportionate revenue—helping businesses build retention offers instead of overspending on cold ads.",
  },
  {
    id: "funnel",
    title: "Fix the Exact Conversion Bottleneck",
    metric: "3.2% overall • 31% View-to-Cart",
    howItHelps:
      "Funnel analysis reveals the biggest drop happens between product view and add-to-cart, directing product-page and pricing improvements where impact is highest.",
  },
  {
    id: "forecast",
    title: "Plan Inventory & Cashflow Ahead",
    metric: "Historical Trend Forecasting",
    howItHelps:
      "Clean, consolidated historical Excel and SQL records feed demand forecasting models—helping teams plan stock and staffing with informed estimates.",
  },
];

export function ExcelToInsightsDemo() {
  const [stage, setStage] = useState<DemoStage>("insights");
  const [activeInsightId, setActiveInsightId] = useState<string>("velocity");
  const shouldReduceMotion = useReducedMotion();

  const activeInsight =
    BUSINESS_GROWTH_INSIGHTS.find((i) => i.id === activeInsightId) ??
    BUSINESS_GROWTH_INSIGHTS[0];

  return (
    <div className="glass-panel relative overflow-hidden rounded-xl p-6 sm:p-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">
              <FileSpreadsheet className="h-3.5 w-3.5 text-blue-700" />
              Excel-to-Insights Workflow
            </Badge>
            <Badge variant="sample">Illustrative Business Case Example</Badge>
          </div>
          <h2 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            From Scattered Excel Spreadsheets to Clear Business Decisions
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Click through all three stages below to see how Lekka Analytics
            consolidates manual Excel files into automated weekly reporting and
            actionable business growth insights.
          </p>
        </div>
      </div>

      {/* 3-Stage Stepper */}
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {[
          {
            id: "before" as const,
            step: "01",
            title: "Raw Excel Chaos (Before)",
            subtitle: "Manual copies, broken formulas & hours lost",
            icon: AlertTriangle,
          },
          {
            id: "automate" as const,
            step: "02",
            title: "Automated Lekka Workflow",
            subtitle: "Clean, consolidate & standardize once",
            icon: Workflow,
          },
          {
            id: "insights" as const,
            step: "03",
            title: "Insights & Business Growth",
            subtitle: "Weekly_Sales_Summary.xlsx & growth actions",
            icon: LineChart,
          },
        ].map((item) => {
          const Icon = item.icon;
          const active = stage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setStage(item.id)}
              className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all cursor-pointer ${
                active
                  ? "border-emerald-600 bg-emerald-50/70 text-slate-900 shadow-xs"
                  : "border-slate-200 bg-slate-50/70 text-slate-600 hover:border-slate-300 hover:text-slate-900"
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <Icon
                  className={`h-5 w-5 ${
                    active ? "text-emerald-700" : "text-slate-400"
                  }`}
                />
                <span className="font-mono text-[11px] text-slate-500">
                  STAGE {item.step}
                </span>
              </div>
              <p className="mt-3 font-display text-sm font-bold text-slate-900">
                {item.title}
              </p>
              <p className="mt-1 text-xs text-slate-600">{item.subtitle}</p>
            </button>
          );
        })}
      </div>

      {/* Stage Content */}
      <div className="mt-6">
        <AnimatePresence mode="wait">
          {stage === "before" && (
            <motion.div
              key="stage-before"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.14 }}
              className="rounded-xl border border-amber-200 bg-amber-50/40 p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                <p className="font-mono text-xs font-semibold text-amber-800">
                  BEFORE LEKKA: Disconnected Manual Spreadsheets
                </p>
                <span className="text-xs text-slate-600">
                  Inconsistent numbers &amp; formulas rebuilt every cycle
                </span>
              </div>

              <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                <table className="w-full min-w-[560px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 font-mono text-slate-600">
                      <th className="px-4 py-2.5">Source Workbook</th>
                      <th className="px-4 py-2.5">Date Format</th>
                      <th className="px-4 py-2.5">Orders</th>
                      <th className="px-4 py-2.5">Revenue Cell</th>
                      <th className="px-4 py-2.5">Manual Issue</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {RAW_EXCEL_ROWS.map((row) => (
                      <tr key={row.file} className="text-slate-700">
                        <td className="px-4 py-3 font-mono font-medium text-blue-700">
                          {row.file}
                        </td>
                        <td className="px-4 py-3 font-mono text-amber-700">
                          {row.date}
                        </td>
                        <td className="px-4 py-3 font-mono font-semibold text-rose-700">
                          {row.orders}
                        </td>
                        <td className="px-4 py-3 font-mono">{row.rev}</td>
                        <td className="px-4 py-3 text-slate-600">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3.5 text-xs text-slate-700">
                <span>
                  Result: Teams spend hours copying CSVs by hand and still
                  cannot tell which products, channels, or customer cohorts
                  actually drive growth.
                </span>
                <button
                  type="button"
                  onClick={() => setStage("automate")}
                  className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
                >
                  See Automated Consolidation
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          )}

          {stage === "automate" && (
            <motion.div
              key="stage-automate"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.14 }}
              className="rounded-xl border border-blue-200 bg-blue-50/40 p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                <p className="font-mono text-xs font-semibold text-blue-800">
                  LEKKA WORKFLOW: Automated Consolidation &amp; Cleaning
                </p>
                <span className="text-xs text-slate-600">
                  Built once, reused every weekly or monthly cycle
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {[
                  {
                    step: "1. Ingest & Consolidate",
                    detail:
                      "Multiple Excel workbooks, CSV exports, and database tables are merged automatically into one clean pipeline.",
                    code: "pandas.concat() / SQL UNION",
                  },
                  {
                    step: "2. Standardize & Validate",
                    detail:
                      "Dates, currency strings, duplicate orders, and #N/A lookups are cleaned and validated against fixed rules.",
                    code: "clean_dates() • deduplicate_orders()",
                  },
                  {
                    step: "3. Generate KPI Summary",
                    detail:
                      "Consistent weekly revenue, order volume, AOV, and plain-language summaries are produced automatically.",
                    code: "output: Weekly_Sales_Summary.xlsx",
                  },
                ].map((card) => (
                  <div
                    key={card.step}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <p className="font-display text-sm font-bold text-slate-900">
                      {card.step}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {card.detail}
                    </p>
                    <p className="mt-3 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-[11px] text-emerald-800">
                      {card.code}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3.5 text-xs text-slate-700">
                <span>
                  Scheduled reporting where technically feasible — same
                  calculations and format every cycle with fewer manual errors.
                </span>
                <button
                  type="button"
                  onClick={() => setStage("insights")}
                  className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
                >
                  Inspect Final Insights Dashboard
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          )}

          {stage === "insights" && (
            <motion.div
              key="stage-insights"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.14 }}
              className="space-y-6"
            >
              {/* KPI Strip */}
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[
                  { label: "Monthly Revenue (Sample)", value: "₹12.50 lakh", accent: "text-slate-900" },
                  { label: "Total Orders (Sample)", value: "2,450", accent: "text-emerald-700" },
                  { label: "Avg Order Value (Sample)", value: "₹510", accent: "text-blue-700" },
                  { label: "Conversion Rate (Sample)", value: "3.2%", accent: "text-teal-700" },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <p className="text-xs text-slate-500">{kpi.label}</p>
                    <p className={`mt-1.5 font-mono text-xl font-bold sm:text-2xl ${kpi.accent}`}>
                      {kpi.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Weekly_Sales_Summary.xlsx Table + Business Growth */}
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                    <span className="font-mono text-xs font-semibold text-slate-900">
                      Weekly_Sales_Summary.xlsx (Auto-Generated View)
                    </span>
                    <span className="font-mono text-[11px] text-slate-500">
                      Hypothetical Example
                    </span>
                  </div>

                  <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 font-mono text-slate-600">
                          <th className="px-3 py-2.5">Week</th>
                          <th className="px-3 py-2.5">Orders</th>
                          <th className="px-3 py-2.5">Revenue (₹ lakh)</th>
                          <th className="px-3 py-2.5">AOV</th>
                          <th className="px-3 py-2.5">WoW Change</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 font-mono">
                        {WEEKLY_SUMMARY_ROWS.map((row) => (
                          <tr key={row.week} className="text-slate-700">
                            <td className="px-3 py-2.5 font-sans font-semibold text-slate-900">
                              {row.week}
                            </td>
                            <td className="px-3 py-2.5">{row.orders}</td>
                            <td className="px-3 py-2.5 font-semibold text-blue-700">
                              ₹{row.revenueLakh.toFixed(2)}
                            </td>
                            <td className="px-3 py-2.5">{row.aov}</td>
                            <td className="px-3 py-2.5 font-semibold text-emerald-700">
                              {row.change}
                            </td>
                          </tr>
                        ))}
                        <tr className="bg-slate-100 font-mono font-bold text-slate-900">
                          <td className="px-3 py-2.5 font-sans">Total</td>
                          <td className="px-3 py-2.5">2,450</td>
                          <td className="px-3 py-2.5 text-blue-700">₹12.50</td>
                          <td className="px-3 py-2.5">₹510</td>
                          <td className="px-3 py-2.5 text-slate-500">–</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-4 flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-950">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <div>
                      <span className="font-semibold">
                        Auto-Generated Executive Summary:{" "}
                      </span>
                      Revenue grew each week. Week 4 was the strongest: ₹3.52
                      lakh from 690 orders.
                    </div>
                  </div>
                </div>

                {/* Business Growth Impact Explorer */}
                <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-5 lg:col-span-5">
                  <div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                      <TrendingUp className="h-4 w-4 text-emerald-700" />
                      How These Insights Grow a Business
                    </div>
                    <p className="mt-1 text-xs text-slate-600">
                      Select an insight area to see the business action it
                      unlocks:
                    </p>

                    <div className="mt-4 space-y-2">
                      {BUSINESS_GROWTH_INSIGHTS.map((item) => {
                        const active = item.id === activeInsightId;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setActiveInsightId(item.id)}
                            className={`w-full rounded-lg border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                              active
                                ? "border-emerald-600 bg-white text-slate-900 shadow-xs"
                                : "border-slate-200 bg-white/60 text-slate-700 hover:border-slate-300"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold">
                                {item.title}
                              </span>
                              <CheckCircle2
                                className={`h-3.5 w-3.5 shrink-0 ${
                                  active ? "text-emerald-700" : "text-slate-300"
                                }`}
                              />
                            </div>
                            <p className="mt-0.5 font-mono text-[11px] text-blue-700">
                              {item.metric}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50/70 p-3.5 text-xs leading-relaxed text-slate-800">
                    <span className="font-semibold text-slate-950">
                      Business Impact:{" "}
                    </span>
                    {activeInsight.howItHelps}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Transparency Footer */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
        <p className="flex items-center gap-2 text-xs text-slate-500">
          <Info className="h-4 w-4 shrink-0 text-amber-600" />
          Hypothetical illustrative data from the Lekka Analytics deck — not
          actual client results.
        </p>
        <Button
          href="/contact?service=Business+Intelligence+and+Reporting"
          variant="primary"
          size="md"
        >
          Automate Your Excel Reporting
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
