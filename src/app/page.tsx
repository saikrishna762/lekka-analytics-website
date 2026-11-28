import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Cloud,
  Database,
  Filter,
  Sparkles,
  Users,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/services";
import { SOLUTION_SEGMENTS } from "@/data/solutions";
import { buildPageMetadata } from "@/lib/seo";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedWelcomeHero } from "@/components/sections/AnimatedWelcomeHero";
import { ArchitectureDiagram } from "@/components/visualizations/ArchitectureDiagram";
import { ReportingAuditCalculator } from "@/components/sections/ReportingAuditCalculator";
import { ProofAndCredentials } from "@/components/sections/ProofAndCredentials";
import { WhyLekkaDifferent } from "@/components/sections/WhyLekkaDifferent";
import { FaqSection } from "@/components/sections/FaqSection";

export const metadata = buildPageMetadata({
  title: "Home",
  description:
    "Lekka Analytics — Turning Data Into Decisions. Report Automation, Power BI & Tableau Dashboards, SQL/Python/Snowflake Analytics, and Generative AI automation.",
  path: "/",
});

const SERVICE_ICONS: Record<ServiceItem["iconName"], React.ElementType> = {
  Users,
  Filter,
  BarChart3,
  Database,
  Sparkles,
  Bot,
  Cloud,
};

export default function HomePage() {
  return (
    <>
      <AnimatedWelcomeHero />

      {/* Interactive Scope & Package Finder */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <ReportingAuditCalculator />
        </Reveal>
      </section>

      {/* Capabilities / 7 Core Services */}
      <section className="border-t border-slate-300/70 bg-[#dfe7f0] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Capabilities"
            title="Seven Core Practices From Raw Data to Autonomous Decisions"
            description="Every engagement combines disciplined data engineering with clear business storytelling—never vanity dashboards."
          />

          <StaggerContainer className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.iconName];
              return (
                <StaggerItem key={service.id}>
                  <Card hover className="flex h-full flex-col justify-between bg-slate-50/50">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-[11px] font-medium text-slate-500">
                          {service.category}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {service.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {service.stack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={`/services#${service.id}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                      >
                        Details
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </Card>
                </StaggerItem>
              );
            })}

            {/* Seasonal Offer Directory Card (Dark Slate Contrast) */}
            <StaggerItem className="sm:col-span-2 lg:col-span-2">
              <div className="executive-dark-panel flex h-full flex-col justify-between rounded-xl p-6 text-slate-100">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/35 bg-emerald-950/60 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                    Christmas Offer • Up to 50% Off
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">
                    Need Automated Reporting, Dashboards, or an AI Roadmap?
                  </h3>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-300">
                    Start with focused Basic Reporting, Business Analytics, or
                    our Flagship Automation &amp; Dashboards workflow—with
                    transparent scope agreed upfront.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href="/services" variant="primary" size="md">
                    Explore Services &amp; Offers
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button href="/solutions" variant="secondary" size="md">
                    Excel-to-Insights Solutions
                  </Button>
                </div>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* What Makes Lekka Analytics Different */}
      <WhyLekkaDifferent />

      {/* Featured Projects & Verified Credentials */}
      <ProofAndCredentials />

      {/* Reference Architecture Diagram */}
      <section className="border-t border-slate-300/70 bg-[#dfe7f0] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Architecture"
            title="Modern Cloud Data & AI Stack Without Enterprise Bloat"
            description="We architect modular pipelines that start lean for startups and small businesses, then scale effortlessly into governed Snowflake & AI systems."
          />
          <div className="mt-12">
            <Reveal>
              <ArchitectureDiagram />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Target Customer Segments */}
      <section className="border-t border-slate-300/70 bg-[#e9eef4] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Who We Serve"
            title="Built for Teams Ready to Outgrow Manual Spreadsheets"
            description="Practical analytics and AI systems calibrated to your stage of growth, budget, and operational reality."
          />

          <StaggerContainer className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SOLUTION_SEGMENTS.map((seg) => (
              <StaggerItem key={seg.id}>
                <Card hover className="flex h-full flex-col justify-between">
                  <div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
                      {seg.segment}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold text-slate-900">
                      {seg.headline}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                      {seg.description}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-slate-200 pt-4">
                    <Link
                      href="/solutions"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                    >
                      See {seg.segment} Solution
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Client Objections FAQ */}
      <section className="border-t border-slate-300/70 bg-[#dfe7f0]">
        <FaqSection />
      </section>

      {/* Final CTA (High-Contrast Executive Petrol Anchor) */}
      <section className="border-t border-slate-300/70 bg-[#e9eef4] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="executive-dark-panel relative overflow-hidden rounded-xl p-8 text-slate-100 sm:p-12">
              <Image
                src="/images/executive-cta-bg.jpg"
                alt=""
                fill
                aria-hidden="true"
                className="pointer-events-none object-cover opacity-75"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090f1e]/92 via-[#090f1e]/75 to-[#090f1e]/55" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent" />
              <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <Badge variant="success" className="mb-3">
                    Free Initial Consultation • Christmas Offer Up to 50% Off
                  </Badge>
                  <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
                    Ready to Turn Raw Data Into Clear Business Decisions?
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-300">
                    Book a consultation via our Contact form, email{" "}
                    <strong className="text-white">info@lekkaanalytics.com</strong>,
                    or ask the{" "}
                    <strong className="text-white">Lekka AI Assistant</strong> in
                    the bottom-right corner for a tailored scope recommendation.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button href="/contact" variant="primary" size="lg">
                    Book Free Consultation
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button href="/projects" variant="secondary" size="lg">
                    Projects
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
