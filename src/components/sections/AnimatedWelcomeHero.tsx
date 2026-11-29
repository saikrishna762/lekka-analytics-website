"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Gift } from "lucide-react";
import { Button } from "@/components/ui/Button";

const HERO_PANELS = [
  {
    src: "/images/project-ai-rag.jpg",
    alt: "Generative AI and RAG intelligence architecture",
    label: "Generative AI & RAG",
  },
  {
    src: "/images/project-bi-dashboard.jpg",
    alt: "Executive Business Intelligence dashboard",
    label: "Business Intelligence",
  },
  {
    src: "/images/project-warehouse.jpg",
    alt: "Cloud data warehouse and automation architecture",
    label: "AI & Data Cloud",
  },
];

export function AnimatedWelcomeHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-[#1e3a4f] bg-[#0f1f2c] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Clean, spacious editorial typography */}
          <div className="lg:col-span-5">
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-300"
            >
              Welcome to Lekka Analytics
            </motion.p>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:leading-[1.08]"
            >
              AI &amp; Business Intelligence That Drives Clear Decisions
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              Grounded Generative AI, workflow automation, and executive Power
              BI, Tableau &amp; Snowflake intelligence built for growing
              companies.
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Button href="/contact" variant="primary" size="lg">
                Book Free Consultation
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-200 transition-colors hover:text-emerald-300"
              >
                Explore Projects
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.32 }}
              className="mt-8 inline-flex items-center gap-2 rounded-md border border-amber-400/30 bg-amber-950/40 px-3 py-1.5 font-mono text-xs text-amber-200"
            >
              <Gift className="h-3.5 w-3.5 text-amber-300" />
              Christmas Offer — Up to 50% Off Introductory Scopes
            </motion.div>
          </div>

          {/* Right Column: Clean 3-panel slanted editorial showcase inspired by reference */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="lg:col-span-7"
          >
            <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:-skew-x-6 lg:px-4">
              {HERO_PANELS.map((panel, idx) => (
                <div
                  key={panel.label}
                  className={`group relative overflow-hidden rounded-lg border border-white/20 bg-[#091824] shadow-2xl ${
                    idx === 0
                      ? "h-[240px] sm:h-[340px] lg:h-[400px]"
                      : idx === 1
                      ? "mt-6 h-[220px] sm:mt-8 sm:h-[320px] lg:h-[380px]"
                      : "mt-3 h-[230px] sm:mt-4 sm:h-[330px] lg:h-[390px]"
                  }`}
                >
                  <Image
                    src={panel.src}
                    alt={panel.alt}
                    fill
                    priority={idx === 0}
                    className="object-cover transition-transform duration-500 group-hover:scale-105 lg:skew-x-6 lg:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#091824]/90 via-transparent to-transparent" />
                  <span className="absolute inset-x-3 bottom-3 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-300 sm:text-xs">
                    {panel.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
