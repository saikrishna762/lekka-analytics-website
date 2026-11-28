"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const FAQS = [
  {
    q: "Do we need a cloud warehouse before working with Lekka Analytics?",
    a: "Not at all. Many of our clients start with Excel spreadsheets, CSV exports, Shopify/POS data, or a simple SQL database. We clean and automate what you have today—and only introduce Snowflake or cloud warehouses when your data volume genuinely benefits.",
  },
  {
    q: "How is working with Lekka Analytics different from hiring a large agency?",
    a: "Lekka Analytics is an independent data analytics company founded by Sai Krishna. You work directly with the analyst building your reports, SQL models, Power BI/Tableau dashboards, and AI automation—with plain-language communication and zero agency handoff delays.",
  },
  {
    q: "How is engagement scope and delivery structured?",
    a: "Every engagement is scoped around your specific data sources, reporting complexity, and business objectives. During your free initial consultation, we review your files and define clear deliverables and milestones before any work begins.",
  },
  {
    q: "How do you keep our business data and AI tools secure?",
    a: "For BI dashboards, we implement Row-Level Security (RLS) so team members only see authorized metrics. For Generative AI & RAG assistants, API keys are isolated inside server-side Cloudflare Workers and customer enquiries are stored in Supabase with Row Level Security enabled.",
  },
  {
    q: "What happens during the free initial consultation?",
    a: "We review your current reporting challenges, inspect what data sources you have (Excel, SQL, storefront, CRM), and give you a clear, fixed-scope recommendation before any paid work begins.",
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Common Questions"
        title="Everything You Need to Know Before Starting"
        description="Straightforward answers on scope, security, tooling, and working together."
      />

      <div className="mt-10 space-y-3">
        {FAQS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={item.q}
              className="glass-panel overflow-hidden rounded-xl transition-colors"
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer"
              >
                <span className="font-display text-sm font-semibold text-slate-900 sm:text-base">
                  {item.q}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-emerald-700 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden"
                  >
                    <p className="border-t border-slate-200 px-6 py-4 text-sm leading-relaxed text-slate-600">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
