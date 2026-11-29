import { ArrowRight, CheckCircle2, Gift, Sparkles } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { ReportingAuditCalculator } from "@/components/sections/ReportingAuditCalculator";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = buildPageMetadata({
  title: "Services",
  description:
    "Explore Lekka Analytics AI & Business Intelligence services and Christmas offers (up to 50% off): Generative AI & RAG, AI Workflow Agents, Power BI & Tableau BI, SQL/Python/Snowflake, and Customer Behaviour Analytics.",
  path: "/services",
});

const SEASONAL_TIERS = [
  {
    name: "BI & Analytics Foundation",
    offerTag: "Up to 50% Off",
    badge: "Christmas Offer",
    featured: false,
    items: [
      "Unified Power BI, Tableau & KPI dashboards",
      "Automated SQL & spreadsheet data consolidation",
      "Best for leadership visibility and clean metrics",
    ],
  },
  {
    name: "Customer & Growth Intelligence",
    offerTag: "Up to 50% Off",
    badge: "Christmas Offer",
    featured: false,
    items: [
      "Funnel drop-off & conversion optimization analysis",
      "Customer retention, cohort & RFM segmentation",
      "Predictive forecasting & plain-language action plans",
    ],
  },
  {
    name: "AI Agents & Enterprise BI",
    offerTag: "Up to 50% Off",
    badge: "Best Value • Flagship Focus",
    featured: true,
    items: [
      "Grounded Generative AI & RAG knowledge assistants",
      "Autonomous workflow agents for triage & KPI digests",
      "End-to-end Snowflake/SQL pipelines + executive BI",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="AI & Business Intelligence Services"
        title="Generative AI, Autonomous Workflows & Enterprise Business Intelligence"
        description="From grounded RAG assistants and AI workflow agents to Power BI, Tableau, and Snowflake intelligence, every capability is engineered for measurable business decisions."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact" variant="primary" size="md">
            Book a Free Initial Consultation
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button href="/solutions" variant="secondary" size="md">
            Explore AI &amp; BI Solutions
          </Button>
        </div>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ServicesGrid />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <ReportingAuditCalculator />
      </section>

      {/* Christmas & Seasonal Offers */}
      <section className="border-t border-slate-300/70 bg-[#dfe7f0] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Seasonal Promotion • Limited-Time Savings"
            title="Christmas Offers — Up to 50% Off Introductory AI & BI Engagements"
            description="Launch your Generative AI assistant, workflow automation, or executive Business Intelligence suite with seasonal savings and a free initial 20-minute consultation."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {SEASONAL_TIERS.map((tier) => (
              <Card
                key={tier.name}
                hover
                className={`flex flex-col justify-between ${
                  tier.featured
                    ? "border-emerald-600/50 bg-emerald-50/40"
                    : ""
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant={tier.featured ? "success" : "accent"}>
                      {tier.featured ? (
                        <Sparkles className="h-3 w-3" />
                      ) : (
                        <Gift className="h-3 w-3" />
                      )}
                      {tier.badge}
                    </Badge>
                    <span className="font-mono text-xs font-semibold text-emerald-700">
                      {tier.offerTag}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-slate-900">
                    {tier.name}
                  </h3>
                  <p className="mt-2 font-mono text-sm font-semibold text-teal-800">
                    Tailored Scope • Free Initial Consultation
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-200 pt-5">
                    {tier.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4">
                  <Button
                    href={`/contact?service=${encodeURIComponent(tier.name)}`}
                    variant={tier.featured ? "primary" : "secondary"}
                    size="md"
                    className="w-full"
                  >
                    Claim Christmas Offer
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-slate-600">
            Christmas offer applies up to 50% off eligible introductory scopes
            booked during the seasonal window. Final scope is tailored to your
            data volume, tools, and business objectives.
          </p>
        </div>
      </section>
    </>
  );
}
