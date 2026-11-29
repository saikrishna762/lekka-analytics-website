"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Cloud,
  Database,
  Filter,
  Sparkles,
  Users,
} from "lucide-react";
import {
  SERVICES,
  type ServiceCategory,
  type ServiceItem,
} from "@/data/services";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const ICON_MAP: Record<ServiceItem["iconName"], React.ElementType> = {
  Users,
  Filter,
  BarChart3,
  Database,
  Sparkles,
  Bot,
  Cloud,
};

const CATEGORIES: ("All" | ServiceCategory)[] = [
  "All",
  "AI & Automation",
  "Analytics & BI",
  "Data Engineering",
];

export function ServicesGrid() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ServiceCategory
  >("All");

  const filteredServices =
    selectedCategory === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <div>
      {/* Filter tabs */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-[#0c1f2c] text-white shadow-sm"
                    : "border border-slate-300 bg-[#f8fafc] text-slate-800 hover:border-teal-600/50 hover:bg-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-xs text-slate-500">
          Showing {filteredServices.length} of {SERVICES.length} core capabilities
        </span>
      </div>

      {/* Service cards */}
      <div className="grid gap-6 lg:grid-cols-2">
        {filteredServices.map((service) => {
          const Icon = ICON_MAP[service.iconName];
          return (
            <Card
              key={service.id}
              id={service.id}
              hover
              className="flex flex-col justify-between scroll-mt-24"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <Badge variant="accent">{service.category}</Badge>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-slate-900">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {service.summary}
                </p>

                <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Problem Solved
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">
                    {service.businessProblem}
                  </p>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Key Deliverables
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {service.deliverables.map((item) => (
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
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {service.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    Ideal for: {service.idealFor.join(" • ")}
                  </span>
                  <Button
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    variant="secondary"
                    size="sm"
                  >
                    Discuss Scope
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
