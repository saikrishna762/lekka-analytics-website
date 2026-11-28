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
    title: "Direct Access to the Analyst",
    description:
      "No account-manager layers or handoffs. You work directly with Founder Sai Krishna from discovery through final delivery.",
  },
  {
    icon: Repeat,
    title: "Automation Over Repeat Retainers",
    description:
      "We automate recurring Excel, SQL, and BI workflows so your reports update consistently without endless manual hours.",
  },
  {
    icon: MessageSquareText,
    title: "Plain-Language Business Clarity",
    description:
      "Every dashboard and analysis comes with clear takeaways and action steps—explained without unnecessary technical jargon.",
  },
  {
    icon: ShieldCheck,
    title: "Right-Sized, Secure Architecture",
    description:
      "Start with the spreadsheets or databases you already use, protected by Row-Level Security (RLS) and server-side AI boundaries.",
  },
];

const COMPARISON_ROWS = [
  {
    dimension: "Who Builds Your Work",
    lekka: "Direct collaboration with the senior analyst building your models",
    others: "Pitched by seniors, handed off to rotating junior teams",
  },
  {
    dimension: "Recurring Reporting",
    lekka: "Automated once so your team stops rebuilding the same Excel sheet",
    others: "Manual monthly prep billed repeatedly on long retainers",
  },
  {
    dimension: "Tooling & Budget Fit",
    lekka: "Works with your existing Excel, SQL, Power BI, Tableau, or Snowflake",
    others: "Pushes expensive enterprise licenses before you need them",
  },
  {
    dimension: "Scope & Transparency",
    lekka: "Clear scope upfront, free initial audit & honest deliverables",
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
