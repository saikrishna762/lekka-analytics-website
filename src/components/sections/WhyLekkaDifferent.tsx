import React from "react";
import {
  CheckCircle2,
  MessageSquareText,
  Repeat,
  ShieldCheck,
  Sparkles,
  UserCheck,
  XCircle,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

const DIFFERENTIATORS = [
  {
    icon: UserCheck,
    title: "Direct AI & BI Architect Access",
    description:
      "No account-manager layers or handoffs. You work directly with Founder Sai Krishna from architecture design through deployment.",
  },
  {
    icon: Repeat,
    title: "Production AI & BI Automation",
    description:
      "We build grounded RAG systems, AI workflow agents, and automated BI pipelines so decisions happen continuously without manual bottlenecks.",
  },
  {
    icon: MessageSquareText,
    title: "Business Outcomes First",
    description:
      "Every AI workflow, Power BI dashboard, and Snowflake model is tied directly to conversion, retention, or operational efficiency.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Security by Design",
    description:
      "Row-Level Security (RLS) on BI dashboards, isolated server-side Gemini AI workers, and Supabase RLS protection from day one.",
  },
];

const COMPARISON_ROWS = [
  {
    dimension: "Who Builds Your System",
    lekka: "Direct collaboration with the AI & BI engineer architecting your stack",
    others: "Pitched by seniors, handed off to rotating junior teams",
  },
  {
    dimension: "AI & BI Integration",
    lekka: "Grounded RAG assistants, workflow agents & Power BI/Snowflake unified",
    others: "Disconnected AI chatbots bolted onto messy, unverified data",
  },
  {
    dimension: "Tooling & Cloud Fit",
    lekka: "Integrates cleanly with Snowflake, SQL, Python, Power BI, Tableau & Excel",
    others: "Pushes bloated software licenses before you need them",
  },
  {
    dimension: "Scope & Transparency",
    lekka: "Clear scope upfront, free initial audit & measurable deliverables",
    others: "Vague estimates, hidden change orders, or vanity dashboards",
  },
];

export function WhyLekkaDifferent() {
  return (
    <section className="border-t border-slate-300/70 bg-[#e9eef4] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What Makes Us Different"
          title="Why Growing Businesses Choose Lekka Analytics"
          description="Practical analyst expertise, automated workflows, and honest communication—without big-agency overhead."
        />

        {/* 4 Core Differentiator Cards */}
        <StaggerContainer className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DIFFERENTIATORS.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title}>
                <Card hover className="flex h-full flex-col justify-between bg-slate-50/50">
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Side-by-Side Comparison */}
        <Reveal delay={0.1}>
          <div className="glass-panel mt-10 overflow-hidden rounded-xl">
            <div className="grid grid-cols-1 border-b border-slate-200 bg-slate-900 px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-300 md:grid-cols-12">
              <div className="md:col-span-3">Comparison Area</div>
              <div className="mt-1 flex items-center gap-1.5 text-emerald-400 md:col-span-5 md:mt-0">
                <Sparkles className="h-3.5 w-3.5" />
                Lekka Analytics
              </div>
              <div className="hidden text-slate-400 md:col-span-4 md:block">
                Typical Agencies &amp; Ad-Hoc Freelancers
              </div>
            </div>

            <div className="divide-y divide-slate-200">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.dimension}
                  className="grid grid-cols-1 gap-3 px-6 py-4 text-sm md:grid-cols-12 md:items-center md:gap-6"
                >
                  <div className="font-display font-semibold text-slate-900 md:col-span-3">
                    {row.dimension}
                  </div>
                  <div className="flex items-start gap-2 font-medium text-emerald-900 md:col-span-5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{row.lekka}</span>
                  </div>
                  <div className="flex items-start gap-2 text-slate-500 md:col-span-4">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                    <span>{row.others}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
