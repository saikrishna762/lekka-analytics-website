import { CheckCircle2, XCircle } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import {
  PROBLEM_SOLUTION_PAIRS,
  REPORT_AUTOMATION_COMPARISON,
} from "@/data/solutions";
import { PageHeader } from "@/components/layout/PageHeader";
import { SolutionsMatrix } from "@/components/sections/SolutionsMatrix";
import { ExcelToInsightsDemo } from "@/components/visualizations/ExcelToInsightsDemo";
import { ArchitectureDiagram } from "@/components/visualizations/ArchitectureDiagram";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = buildPageMetadata({
  title: "Solutions",
  description:
    "Explore how Lekka Analytics combines Artificial Intelligence, Business Intelligence, and cloud data automation for Startups, SMBs, E-Commerce, Retail, Manufacturing, and Logistics.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="AI & Business Intelligence Solutions"
        title="Transform Fragmented Data Into Predictive BI & AI Intelligence"
        description="See how Lekka Analytics unifies scattered spreadsheets, databases, and operational tools into automated Business Intelligence dashboards, forecasting, and AI workflows."
      />

      {/* Flagship Excel-to-Insights Workflow */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ExcelToInsightsDemo />
      </section>

      {/* Before vs After Flagship Report Automation */}
      <section className="border-y border-slate-300/70 bg-[#dfe7f0] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Business Intelligence & Automation"
            title="Stop Rebuilding Reports — Let Automated BI & AI Surface Insights"
            description="Unifying ingestion, transformation, and KPI intelligence frees your team to act on strategy instead of reconciling files."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Card className="border-rose-200 bg-rose-50/40">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-rose-700">
                Before Lekka Analytics
              </p>
              <ul className="mt-4 space-y-3">
                {REPORT_AUTOMATION_COMPARISON.before.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="border-emerald-200 bg-emerald-50/40">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800">
                After Lekka Analytics
              </p>
              <ul className="mt-4 space-y-3">
                {REPORT_AUTOMATION_COMPARISON.after.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-800"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <p className="mt-4 text-center text-xs text-slate-500">
            {REPORT_AUTOMATION_COMPARISON.note}
          </p>
        </div>
      </section>

      {/* Problem -> How Lekka Helps Table */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Problem → Solution"
          title="Problems Business Owners Face, and How Lekka Helps"
          description="Analyst skills and structured workflows for your business—without having to hire a full in-house analytics team."
        />

        <div className="glass-panel mt-10 overflow-hidden rounded-xl">
          <div className="grid grid-cols-1 border-b border-slate-200 bg-slate-900 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-300 sm:grid-cols-2">
            <span>The Problem</span>
            <span className="hidden sm:block text-emerald-400">How Lekka Analytics Helps</span>
          </div>
          <div className="divide-y divide-slate-200">
            {PROBLEM_SOLUTION_PAIRS.map((pair) => (
              <div
                key={pair.problem}
                className="grid grid-cols-1 gap-2 px-6 py-4 text-sm sm:grid-cols-2 sm:gap-6"
              >
                <span className="text-slate-700">{pair.problem}</span>
                <span className="flex items-center gap-2 font-medium text-emerald-900">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  {pair.solution}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry & Stage Segment Explorer */}
      <section className="border-t border-slate-300/70 bg-[#dfe7f0] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Who We Help"
            title="Built for Teams Without an Analytics Department"
            description="Select a business segment to explore tailored challenges, architecture layers, and recommended starter deliverables."
            className="mb-10"
          />
          <SolutionsMatrix />
        </div>
      </section>

      <section className="border-t border-slate-300/70 bg-[#e9eef4] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Unified Foundation"
            title="How Our Four-Layer Stack Connects"
            description="Every Lekka Analytics engagement follows a clean, maintainable progression from raw spreadsheets and data sources to automated decisions."
            className="mb-10"
          />
          <ArchitectureDiagram />
        </div>
      </section>
    </>
  );
}
