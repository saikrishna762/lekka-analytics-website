"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Layers, ShieldAlert } from "lucide-react";
import { SOLUTION_SEGMENTS } from "@/data/solutions";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function SolutionsMatrix() {
  const [activeId, setActiveId] = useState<string>(SOLUTION_SEGMENTS[0].id);
  const current =
    SOLUTION_SEGMENTS.find((seg) => seg.id === activeId) ?? SOLUTION_SEGMENTS[0];

  return (
    <div>
      {/* Segment selector */}
      <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {SOLUTION_SEGMENTS.map((seg) => {
          const active = seg.id === activeId;
          return (
            <button
              key={seg.id}
              type="button"
              onClick={() => setActiveId(seg.id)}
              className={`rounded-xl border p-4 text-left transition-all cursor-pointer ${
                active
                  ? "border-emerald-600 bg-emerald-50/70 text-slate-900 shadow-xs"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
              }`}
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-700">
                Segment
              </span>
              <p className="mt-1 font-display text-base font-bold text-slate-900">
                {seg.segment}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected segment deep-dive */}
      <motion.div
        key={current.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
            <div className="max-w-2xl">
              <Badge variant="accent" className="mb-3">
                Tailored for {current.segment}
              </Badge>
              <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                {current.headline}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {current.description}
              </p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-800">
                Recommended Starting Focus
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {current.starterDeliverable}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {/* Common Bottlenecks */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <ShieldAlert className="h-4 w-4 text-amber-600" />
                Common Bottlenecks We Solve
              </div>
              <ul className="mt-4 space-y-3">
                {current.challenges.map((challenge) => (
                  <li
                    key={challenge}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recommended 3-layer architecture */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Layers className="h-4 w-4 text-blue-700" />
                Recommended Architecture Blueprint
              </div>
              <div className="mt-4 space-y-3">
                {current.recommendedArchitecture.map((item) => (
                  <div
                    key={item.layer}
                    className="rounded-lg border border-slate-200 bg-white p-3.5"
                  >
                    <p className="font-mono text-xs font-semibold text-emerald-700">
                      {item.layer}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-500">
                Core Services:
              </span>
              {current.matchedServices.map((srv) => (
                <span
                  key={srv}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-800"
                >
                  <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                  {srv}
                </span>
              ))}
            </div>

            <Button
              href={`/contact?businessType=${encodeURIComponent(current.segment)}`}
              variant="primary"
              size="md"
            >
              Request {current.segment} Consultation
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
