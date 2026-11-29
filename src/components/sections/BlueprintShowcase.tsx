"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  ExternalLink,
  FolderGit2,
  ShieldCheck,
} from "lucide-react";
import {
  PORTFOLIO_PROJECTS,
  VERIFIED_CREDENTIALS,
  type ProjectCategory,
} from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const FILTER_OPTIONS: ("All Projects" | ProjectCategory)[] = [
  "All Projects",
  "Power BI & Tableau",
  "Data Analytics & SQL",
  "ETL & Warehousing",
  "Automation",
];

export function BlueprintShowcase() {
  const [selectedFilter, setSelectedFilter] = useState<
    "All Projects" | ProjectCategory
  >("All Projects");

  const filteredProjects =
    selectedFilter === "All Projects"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.categories.includes(selectedFilter));

  return (
    <div className="space-y-14">
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {FILTER_OPTIONS.map((filter) => {
            const active = selectedFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedFilter(filter)}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-[#0c1f2c] text-white shadow-sm"
                    : "border border-slate-300 bg-[#f8fafc] text-slate-800 hover:border-teal-600/50 hover:bg-white"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <a
          href="https://github.com/sai-krishna-akkala?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-800 hover:text-emerald-950"
        >
          <FolderGit2 className="h-3.5 w-3.5" />
          GitHub Repositories
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      {/* Visual Project Tiles (Image + Title + Concise Description) */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: idx * 0.04 }}
            className="glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-xl"
          >
            {/* Visual Tile Thumbnail */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c1f2c]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#091824]/85 via-transparent to-transparent" />
              <span className="absolute left-3.5 top-3.5 rounded-md border border-white/20 bg-[#091824]/85 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300 backdrop-blur-sm">
                {project.badge}
              </span>
              <span className="absolute bottom-3 left-3.5 font-mono text-xs font-medium text-white">
                {project.impactMetric}
              </span>
            </div>

            {/* Tile Content */}
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {project.description}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-200 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-blue-700 hover:underline"
                    >
                      GitHub
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-slate-500">
                      Case Study
                    </span>
                  )}

                  <Button
                    href={`/contact?service=${encodeURIComponent(project.title)}`}
                    variant="secondary"
                    size="sm"
                  >
                    Build Similar
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Verified Credentials */}
      <div className="border-t border-slate-300/80 pt-12">
        <div className="mb-8">
          <Badge variant="success" className="mb-3">
            <ShieldCheck className="h-3.5 w-3.5" />
            Verified Credentials
          </Badge>
          <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Backed by Certified AI &amp; Data Analytics Expertise
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VERIFIED_CREDENTIALS.map((cred) => (
            <Card key={cred.title} className="flex flex-col justify-between">
              <div>
                <Award className="h-5 w-5 text-emerald-700" />
                <h3 className="mt-3 font-display text-base font-bold text-slate-900">
                  {cred.title}
                </h3>
                <p className="mt-1 font-mono text-xs font-medium text-blue-700">
                  {cred.issuer}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                  {cred.detail}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
