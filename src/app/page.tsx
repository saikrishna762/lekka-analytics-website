import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BarChart3, Bot, Cloud, Sparkles } from "lucide-react";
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
import { ProofAndCredentials } from "@/components/sections/ProofAndCredentials";
import { WhyLekkaDifferent } from "@/components/sections/WhyLekkaDifferent";

export const metadata = buildPageMetadata({
  title: "Home",
  description:
    "Lekka Analytics — Artificial Intelligence & Business Intelligence Company. Generative AI & RAG solutions, AI agents, Power BI & Tableau dashboards, and Snowflake/SQL/Python analytics.",
  path: "/",
});

const CORE_PILLARS = [
  {
    icon: Sparkles,
    title: "Generative AI & RAG",
    description:
      "Private RAG assistants grounded in your SOPs, docs, and catalogs with strict server-side security.",
    href: "/services#generative-ai-rag",
  },
  {
    icon: Bot,
    title: "AI Workflow Agents",
    description:
      "Automate lead qualification, ticket triage, CRM enrichment, and scheduled KPI intelligence.",
    href: "/services#ai-agents-automation",
  },
  {
    icon: BarChart3,
    title: "Business Intelligence",
    description:
      "Single-source-of-truth Power BI & Tableau dashboards with Row-Level Security and clear KPIs.",
    href: "/services#business-intelligence",
  },
  {
    icon: Cloud,
    title: "Snowflake, SQL & Python",
    description:
      "Scalable ELT pipelines, Star Schema warehousing, and customer & funnel optimization.",
    href: "/services#sql-python-snowflake",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Clean Editorial Hero inspired by reference */}
      <AnimatedWelcomeHero />

      {/* Crisp 4-Card AI & BI Focus */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What We Do"
          title="Artificial Intelligence & Business Intelligence, Built Cleanly"
          description="Focused engineering across AI workflows, executive BI dashboards, and scalable cloud data."
        />

        <StaggerContainer className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title}>
                <Card hover className="flex h-full flex-col justify-between">
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h2 className="mt-4 font-display text-lg font-bold text-slate-900">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-slate-200 pt-4">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                    >
                      Learn more
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>

      {/* Featured Project Tiles (Image + Description) */}
      <ProofAndCredentials />

      {/* What Makes Us Different */}
      <WhyLekkaDifferent />

      {/* Clean Final CTA */}
      <section className="border-t border-slate-300/70 bg-[#dfe7f0] py-20">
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
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#091824]/92 via-[#091824]/75 to-[#091824]/55" />
              <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <Badge variant="success" className="mb-3">
                    Free Initial Consultation • Christmas Offer Up to 50% Off
                  </Badge>
                  <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
                    Ready to Turn Data Into Clear Business Decisions?
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-300">
                    Reach out via our Contact form, email{" "}
                    <strong className="text-white">info@lekkaanalytics.com</strong>,
                    or chat with the{" "}
                    <strong className="text-white">Lekka AI Assistant</strong>.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button href="/contact" variant="primary" size="lg">
                    Book Free Consultation
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button href="/services" variant="secondary" size="lg">
                    Services &amp; Offers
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
