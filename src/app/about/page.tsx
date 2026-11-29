import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Compass,
  Cpu,
  Database,
  ExternalLink,
  FileSearch,
  Layers,
  ShieldCheck,
  Sparkles,
  Target,
  Wrench,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/navigation";
import { buildPageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhyLekkaDifferent } from "@/components/sections/WhyLekkaDifferent";

export const metadata = buildPageMetadata({
  title: "About Us",
  description:
    "About Lekka Analytics — an Artificial Intelligence & Business Intelligence company founded by Sai Krishna. Turning Data Into Decisions.",
  path: "/about",
});

const SIX_STEP_PROCESS = [
  {
    step: "01",
    title: "Understand Requirements",
    description: "What do you need to know, report, or decide?",
    icon: Compass,
  },
  {
    step: "02",
    title: "Review Your Data",
    description: "Collect and review the spreadsheets, exports, or databases available.",
    icon: FileSearch,
  },
  {
    step: "03",
    title: "Clean & Prepare",
    description: "Fix gaps and inconsistencies; structure the data reliably.",
    icon: Wrench,
  },
  {
    step: "04",
    title: "Analyse",
    description: "Identify trends, customer patterns, bottlenecks, and insights.",
    icon: BarChart3,
  },
  {
    step: "05",
    title: "Build",
    description: "Create reports, dashboards, SQL/Python models, or automation as scoped.",
    icon: Database,
  },
  {
    step: "06",
    title: "Deliver & Explain",
    description: "Hand over results and walk through actionable insights in plain language.",
    icon: Layers,
  },
];

const TECH_ECOSYSTEM = [
  { group: "Data & Warehousing", items: ["Snowflake", "PostgreSQL / Supabase", "Excel & CSV Pipelines", "dbt Core"] },
  { group: "Analytics & Engineering", items: ["SQL", "Python", "pandas", "Next.js & TypeScript"] },
  { group: "Business Intelligence", items: ["Power BI", "Looker Studio", "Excel Dashboards", "Custom Web BI"] },
  { group: "AI & Edge Cloud", items: ["Google Gemini API", "RAG Pipelines", "Cloudflare Workers", "Cloudflare Pages"] },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Lekka Analytics"
        title="Artificial Intelligence & Business Intelligence Built Around Decisions"
        description={SITE_CONFIG.studioPositioning}
      />

      {/* Founder & Studio Positioning */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Card className="p-6 sm:p-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 font-display text-lg font-bold text-white">
                  SK
                </span>
                <div>
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    {SITE_CONFIG.founder} — Founder, {SITE_CONFIG.name}
                  </h2>
                  <p className="text-xs font-medium text-emerald-700">
                    Hands-on analytics, delivered in plain language
                  </p>
                </div>
              </div>

              <p className="mt-5 text-base leading-relaxed text-slate-700">
                &ldquo;Founded by a data analytics professional with experience
                in enterprise reporting, analytics, SQL, Python, cloud
                technologies, and data-driven solutions.&rdquo;
              </p>

              <p className="mt-3 text-xs text-slate-500">
                An independent venture — not affiliated with or endorsed by any
                employer. You work directly with the analyst building your
                reports and automation workflows.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  "Enterprise Reporting",
                  "Analytics",
                  "SQL",
                  "Python",
                  "Cloud Technologies",
                  "Data-Driven Solutions",
                ].map((skill) => (
                  <Badge key={skill} variant="default">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-5 lg:col-span-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
                How Lekka Works With You
              </p>
              {[
                "Plain-language communication",
                "Clear scope before work starts",
                "Focus on business outcomes, not tools",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-slate-800"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </div>
              ))}
              <div className="pt-2">
                <a
                  href={SITE_CONFIG.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700 hover:underline"
                >
                  <ExternalLink className="h-4 w-4" />
                  Connect with Sai Krishna on LinkedIn
                </a>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Core Values */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          <Card hover>
            <Target className="h-6 w-6 text-emerald-700" />
            <h2 className="mt-4 font-display text-xl font-bold text-slate-900">
              Decision-First Intelligence
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Clean, unified Business Intelligence dashboards and KPIs instead
              of scattered exports—so every team acts on trusted numbers.
            </p>
          </Card>

          <Card hover>
            <ShieldCheck className="h-6 w-6 text-blue-700" />
            <h2 className="mt-4 font-display text-xl font-bold text-slate-900">
              Radical Transparency
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              We never publish fabricated testimonials, fake client logos, or
              guaranteed ROI promises. Every project is backed by real code and
              clear scope.
            </p>
          </Card>

          <Card hover>
            <Sparkles className="h-6 w-6 text-teal-700" />
            <h2 className="mt-4 font-display text-xl font-bold text-slate-900">
              Grounded AI &amp; Automation
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Practical Generative AI, RAG assistants, and workflow agents
              grounded in your verified company data—built with zero client-side
              key exposure.
            </p>
          </Card>
        </div>
      </section>

      {/* What Makes Us Different */}
      <WhyLekkaDifferent />

      {/* 6-Step Delivery Process */}
      <section className="border-y border-slate-300/70 bg-[#dfe7f0] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How We Work"
            title="A Simple Six-Step Delivery Process"
            description="From raw spreadsheets and requirements to clean automation and plain-language insights."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SIX_STEP_PROCESS.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.step} className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        STEP {item.step}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>

          <p className="mt-6 text-center text-xs text-slate-500">
            The exact process depends on the project. Not every step applies to
            every engagement.
          </p>
        </div>
      </section>

      {/* Technology Ecosystem */}
      <section className="bg-[#e9eef4] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Technology Ecosystem"
            title="Built on Proven, Cost-Efficient Tools"
            description="We avoid unnecessary licensing overhead and build with battle-tested spreadsheet, SQL, Python, cloud, and AI platforms."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_ECOSYSTEM.map((group) => (
              <Card key={group.group} className="bg-slate-50/50">
                <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  <Cpu className="h-3.5 w-3.5" />
                  {group.group}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-800">
                  {group.items.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-2 font-medium"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Button href="/contact" variant="primary" size="lg">
              Book a Free Initial Consultation
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
