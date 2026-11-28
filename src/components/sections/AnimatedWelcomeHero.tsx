"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Gift, Layers, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HeroAnalyticsPreview } from "@/components/visualizations/HeroAnalyticsPreview";

const CAPABILITY_PILLS = [
  "Report Automation",
  "Customer Behaviour Analytics",
  "Funnel & CRO",
  "Power BI & Tableau",
  "SQL • Python • Snowflake",
  "Generative AI & RAG",
  "Workflow Automation",
];

export function AnimatedWelcomeHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-[#1e3a4f] bg-[#0c1f2c] text-white">
      {/* Deep Petrol-Teal Topographic Background Image */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Image
          src="/images/executive-cta-bg.jpg"
          alt=""
          fill
          priority
          aria-hidden="true"
          className="object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#091824]/92 via-[#0c1f2c]/72 to-[#0c1f2c]/45" />
      </div>

      {/* Foreground Content */}
      <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-22 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/35 bg-emerald-950/75 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                <Sparkles className="h-3 w-3 text-emerald-300" />
                Turning Data Into Decisions.
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-400/40 bg-amber-950/70 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                <Gift className="h-3 w-3 text-amber-300" />
                Christmas Offer • Up to 50% Off
              </span>
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.07]"
            >
              Executive{" "}
              <span className="text-gradient-accent">
                Analytics, BI &amp; AI Automation
              </span>{" "}
              Built for Modern Growth
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg"
            >
              Lekka Analytics is an independent data analytics company helping
              startups, small businesses, e-commerce brands, and growing
              companies automate manual reporting, uncover customer insights,
              and deploy grounded AI workflows.
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Button href="/contact" variant="primary" size="lg">
                Book Free Consultation
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/projects" variant="secondary" size="lg">
                Projects
              </Button>
            </motion.div>

            {/* Core Architectural Pillars */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-10 grid grid-cols-1 gap-3 border-t border-white/15 pt-6 sm:grid-cols-3"
            >
              <div className="rounded-lg border border-white/15 bg-[#091824]/75 p-3.5 backdrop-blur-sm">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                  <Layers className="h-3.5 w-3.5" />
                  Core Stack
                </div>
                <p className="mt-1.5 text-sm font-semibold text-white">
                  SQL, Python &amp; Snowflake
                </p>
              </div>
              <div className="rounded-lg border border-white/15 bg-[#091824]/75 p-3.5 backdrop-blur-sm">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-teal-300">
                  <Zap className="h-3.5 w-3.5" />
                  AI Engineering
                </div>
                <p className="mt-1.5 text-sm font-semibold text-white">
                  RAG &amp; Workflow Agents
                </p>
              </div>
              <div className="rounded-lg border border-white/15 bg-[#091824]/75 p-3.5 backdrop-blur-sm">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-amber-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Direct Delivery
                </div>
                <p className="mt-1.5 text-sm font-semibold text-white">
                  Plain-Language Clarity
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right column: studio command card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-6"
          >
            <HeroAnalyticsPreview />
          </motion.div>
        </div>

        {/* Precision Capability Index Bar */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 border-t border-white/15 pt-6"
        >
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CAPABILITY_PILLS.map((pill, idx) => (
              <motion.span
                key={pill}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.42 + idx * 0.04 }}
                className="rounded-md border border-white/15 bg-[#091824]/80 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-200 transition-colors hover:border-emerald-400/50 hover:text-white"
              >
                {pill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
