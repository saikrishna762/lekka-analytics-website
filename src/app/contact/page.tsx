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

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          <aside className="flex flex-col gap-4 lg:col-span-5">
            <Card className="flex flex-1 flex-col justify-center p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-base font-bold text-slate-900">
                    Direct Contact
                  </h2>
                  <p className="text-xs text-slate-500">
                    Speak directly with our AI &amp; BI team
                  </p>
                </div>
              </div>

              <div className="mt-3.5 space-y-2 border-t border-slate-100 pt-3.5 text-xs sm:text-sm">
                <p className="flex items-center gap-2.5 font-medium text-slate-900">
                  <User className="h-4 w-4 shrink-0 text-emerald-700" />
                  <span>Founder: {SITE_CONFIG.founder}</span>
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-2.5 font-mono text-xs text-blue-700 hover:underline"
                >
                  <Mail className="h-4 w-4 shrink-0 text-blue-700" />
                  {SITE_CONFIG.email}
                </a>
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2.5 font-mono text-xs text-slate-700 hover:text-emerald-700"
                >
                  <Phone className="h-4 w-4 shrink-0 text-emerald-700" />
                  {SITE_CONFIG.phone}
                </a>
                <a
                  href={SITE_CONFIG.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-xs font-medium text-blue-700 hover:underline"
                >
                  <ExternalLink className="h-4 w-4 shrink-0 text-blue-700" />
                  linkedin.com/in/venkata-krishna03
                </a>
              </div>
            </Card>

            <Card className="flex flex-1 flex-col justify-center p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 text-blue-700">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-base font-bold text-slate-900">
                    What Happens Next
                  </h2>
                  <p className="text-xs text-slate-500">
                    Response within 24 hours
                  </p>
                </div>
              </div>

              <ol className="mt-3.5 space-y-2 border-t border-slate-100 pt-3.5 text-xs leading-relaxed text-slate-600">
                <li className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[10px] font-bold text-white">
                    1
                  </span>
                  <span>Instant confirmation and Reference ID on submission.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[10px] font-bold text-white">
                    2
                  </span>
                  <span>Review of your AI, RAG, SQL, Snowflake, or BI needs.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[10px] font-bold text-white">
                    3
                  </span>
                  <span>Clear action plan and consultation invite within 24 hrs.</span>
                </li>
              </ol>
            </Card>

            <Card className="flex flex-1 flex-col justify-center border-emerald-200 bg-emerald-50/70 p-5 sm:p-6">
              <div className="flex items-center gap-2 text-emerald-800">
                <Sparkles className="h-4 w-4 shrink-0" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Christmas Offer
                </span>
              </div>
              <h2 className="mt-2 font-display text-base font-bold text-slate-900">
                Up to 50% Off + Free 20-Minute Consultation
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Eligible new AI, RAG, and Business Intelligence engagements receive introductory seasonal pricing.
              </p>
            </Card>
          </aside>

          <div className="flex lg:col-span-7">
            <Suspense
              fallback={
                <div className="glass-panel flex w-full items-center justify-center rounded-xl p-8 text-sm text-slate-500">
                  Loading enquiry form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
