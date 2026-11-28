"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  CheckCircle2,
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
      {/* Projects source transparency bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-emerald-200 bg-emerald-50/70 px-5 py-4">
        <div className="flex items-start gap-3">
          <FolderGit2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
          <p className="text-sm text-slate-700">
            <span className="font-semibold text-slate-900">
              Verified Engineering Projects:
            </span>{" "}
            Real end-to-end Power BI, Tableau, Python, SQL, and Data Warehouse
            systems built by Founder Sai Krishna.
          </p>
        </div>
        <a
          href="https://github.com/sai-krishna-akkala?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-800 hover:text-emerald-950"
        >
          View GitHub Repositories
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Interactive Filter Tabs */}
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
        <span className="font-mono text-xs text-slate-500">
          Showing {filteredProjects.length} of {PORTFOLIO_PROJECTS.length} projects
        </span>
      </div>

      {/* Real Data Analytics & BI Projects Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {filteredProjects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.04 }}
          >
            <Card hover className="flex h-full flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="accent">{project.badge}</Badge>
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-medium text-blue-700 transition-colors hover:border-blue-300 hover:bg-blue-50"
                    >
                      GitHub Repo
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-slate-500">
                      Architecture Case Study
                    </span>
                  )}
                </div>

                <h2 className="mt-4 font-display text-xl font-bold text-slate-900">
                  {project.title}
                </h2>

                <p className="mt-2 font-mono text-xs font-semibold text-emerald-700">
                  {project.impactMetric}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-slate-200 pt-4">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-end">
                  <Button
                    href={`/contact?service=${encodeURIComponent(project.title)}`}
                    variant="secondary"
                    size="sm"
                  >
                    Build Similar Solution
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Verified Credentials */}
      <div className="border-t border-slate-200 pt-12">
        <div className="mb-8">
          <Badge variant="success" className="mb-3">
            <ShieldCheck className="h-3.5 w-3.5" />
            Verified Credentials &amp; Academic Track Record
          </Badge>
          <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Backed by Certified Data Analytics &amp; Engineering Rigor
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
