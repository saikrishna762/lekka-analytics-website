import { Suspense } from "react";
import { Clock, ExternalLink, Mail, Phone, Sparkles, User } from "lucide-react";
import { SITE_CONFIG } from "@/data/navigation";
import { buildPageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactForm } from "@/components/sections/ContactForm";
import { Card } from "@/components/ui/Card";

export const metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Book a free initial consultation with Lekka Analytics. Reach Sai Krishna at info@lekkaanalytics.com or submit your Data Analytics, Report Automation, or AI enquiry.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Let's Talk • Book a Free Initial Consultation"
        title="Build Your AI & Business Intelligence Advantage"
        description="Tell us about your AI, RAG, Business Intelligence, or cloud data goals and we will outline a clear, practical roadmap."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="glass-panel rounded-xl p-8 text-sm text-slate-500">
                  Loading enquiry form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-5">
            <Card className="p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    Direct Contact
                  </h2>
                  <p className="text-xs text-slate-500">
                    Speak directly with our AI &amp; BI team
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-sm">
                <p className="flex items-center gap-2.5 font-medium text-slate-900">
                  <User className="h-4 w-4 shrink-0 text-emerald-700" />
                  <span>Founder: {SITE_CONFIG.founder}</span>
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-2.5 font-mono text-xs text-blue-700 hover:underline sm:text-sm"
                >
                  <Mail className="h-4 w-4 shrink-0 text-blue-700" />
                  {SITE_CONFIG.email}
                </a>
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2.5 font-mono text-xs text-slate-700 hover:text-emerald-700 sm:text-sm"
                >
                  <Phone className="h-4 w-4 shrink-0 text-emerald-700" />
                  {SITE_CONFIG.phone}
                </a>
                <a
                  href={SITE_CONFIG.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-xs font-medium text-blue-700 hover:underline sm:text-sm"
                >
                  <ExternalLink className="h-4 w-4 shrink-0 text-blue-700" />
                  linkedin.com/in/venkata-krishna03
                </a>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 text-blue-700">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    What Happens Next
                  </h2>
                  <p className="text-xs text-slate-500">
                    Response guaranteed within 24 hours
                  </p>
                </div>
              </div>

              <ol className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
                <li className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[11px] font-bold text-white">
                    1
                  </span>
                  <span>
                    You receive an instant confirmation and Reference ID on submission.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[11px] font-bold text-white">
                    2
                  </span>
                  <span>
                    We review your AI, RAG, SQL, Snowflake, or BI reporting needs.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[11px] font-bold text-white">
                    3
                  </span>
                  <span>
                    We reply within 24 hours with a clear plan and schedule your consultation.
                  </span>
                </li>
              </ol>
            </Card>

            <Card className="border-emerald-200 bg-emerald-50/70 p-6">
              <div className="flex items-center gap-2 text-emerald-800">
                <Sparkles className="h-4 w-4 shrink-0" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Christmas Offer
                </span>
              </div>
              <p className="mt-2 font-display text-base font-bold text-slate-900">
                Up to 50% Off + Free 20-Minute Consultation
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Eligible new AI, RAG, and Business Intelligence engagements receive introductory seasonal pricing.
              </p>
            </Card>
          </aside>
        </div>
      </section>
    </>
  );
}
