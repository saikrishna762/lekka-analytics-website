import { Suspense } from "react";
import { Clock, ExternalLink, Mail, Phone, ShieldCheck, Sparkles, User } from "lucide-react";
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
        title="Simplify Your Reporting & Turn Business Data Into Insights"
        description="Tell us about your reporting, Excel automation, analytics, or AI challenges and we will discuss what is possible."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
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

          <div className="space-y-5 lg:col-span-4">
            <Card>
              <Mail className="h-5 w-5 text-emerald-700" />
              <h2 className="mt-3 font-display text-lg font-bold text-slate-900">
                Direct Contact
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Work directly with the analyst building your reports and workflows.
              </p>

              <div className="mt-4 space-y-2.5 text-sm">
                <p className="flex items-center gap-2 font-medium text-slate-900">
                  <User className="h-4 w-4 text-emerald-700" />
                  <span>Founder: {SITE_CONFIG.founder}</span>
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-2 font-mono text-xs text-blue-700 hover:underline sm:text-sm"
                >
                  <Mail className="h-4 w-4 shrink-0 text-blue-700" />
                  {SITE_CONFIG.email}
                </a>
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2 font-mono text-xs text-slate-700 hover:text-emerald-700 sm:text-sm"
                >
                  <Phone className="h-4 w-4 shrink-0 text-emerald-700" />
                  {SITE_CONFIG.phone}
                </a>
                <a
                  href={SITE_CONFIG.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-medium text-blue-700 hover:underline sm:text-sm"
                >
                  <ExternalLink className="h-4 w-4 shrink-0 text-blue-700" />
                  linkedin.com/in/venkata-krishna03
                </a>
              </div>
            </Card>

            <Card>
              <Clock className="h-5 w-5 text-blue-700" />
              <h2 className="mt-3 font-display text-lg font-bold text-slate-900">
                What Happens Next
              </h2>
              <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-600">
                <li>1. Your enquiry is validated and saved securely in Supabase.</li>
                <li>2. We review your current Excel, SQL, or cloud data sources.</li>
                <li>3. You receive a clear, plain-language scope and recommendation.</li>
              </ul>
            </Card>

            <Card>
              <div className="flex items-center gap-2 text-emerald-700">
                <ShieldCheck className="h-5 w-5" />
                <Sparkles className="h-4 w-4 text-blue-700" />
              </div>
              <h2 className="mt-3 font-display text-lg font-bold text-slate-900">
                Secure Serverless Pipeline
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Both our Contact Form and the Lekka AI Assistant route requests
                through an isolated Cloudflare Worker API with Row Level
                Security enabled on Supabase.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
