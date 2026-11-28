import { ArrowRight, CheckCircle2, Gift, Sparkles } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = buildPageMetadata({
  title: "Services",
  description:
    "Explore Lekka Analytics services & seasonal Christmas offers (up to 50% off): Report Automation, Customer Behaviour Analytics, Funnel & CRO, Business Intelligence, SQL/Python/Snowflake, Generative AI & RAG.",
  path: "/services",
});

const SEASONAL_TIERS = [
  {
    name: "Basic Reporting",
    offerTag: "Up to 50% Off",
    badge: "Christmas Offer",
    featured: false,
    items: [
      "Clean, structured Excel reports",
      "Executive KPI summaries",
      "Best for one defined reporting need",
    ],
  },
  {
    name: "Business Analytics",
    offerTag: "Up to 50% Off",
    badge: "Christmas Offer",
    featured: false,
    items: [
      "Business performance analysis",
      "Customer & repeat-buyer segmentation",
      "Insights explained in plain language",
    ],
  },
  {
    name: "Automation & Dashboards",
    offerTag: "Up to 50% Off",
    badge: "Best Value • Flagship Focus",
    featured: true,
    items: [
      "Automated recurring reporting workflows",
      "Interactive Power BI / Tableau dashboard setup",
      "Consistent KPI tracking views across teams",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Full-Spectrum Data Analytics, Report Automation & AI Solutions"
        description="From Excel report automation and Snowflake data modeling to executive BI dashboards and grounded Generative AI workflows, every service is engineered for business clarity."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact" variant="primary" size="md">
            Book a Free Initial Consultation
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button href="/solutions" variant="secondary" size="md">
            See Excel-to-Insights Solutions
          </Button>
        </div>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ServicesGrid />
      </section>

      {/* Christmas & Seasonal Offers */}
      <section className="border-t border-slate-300/70 bg-[#dfe7f0] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Seasonal Promotion • Limited-Time Savings"
            title="Christmas Offers — Up to 50% Off Introductory Engagements"
            description="Launch your reporting automation, Power BI dashboards, or customer analytics with special seasonal discounts and a free initial 20-minute data audit."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {SEASONAL_TIERS.map((tier) => (
              <Card
                key={tier.name}
                hover
                className={`flex flex-col justify-between ${
                  tier.featured
                    ? "border-emerald-600/50 bg-emerald-50/30"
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
                  <p className="mt-2 font-mono text-sm font-semibold text-blue-700">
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

          <p className="mt-6 text-center text-xs text-slate-500">
            Christmas offer applies up to 50% off eligible introductory scopes
            booked during the seasonal window. Final scope is tailored to your
            data volume, tools, and business objectives.
          </p>
        </div>
      </section>
    </>
  );
}
