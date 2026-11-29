"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Send,
  ShieldCheck,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import { ApiError, submitEnquiry } from "@/lib/api";
import {
  validateEnquiryPayload,
  type ValidationErrors,
} from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const BUSINESS_TYPES = [
  "Startup",
  "Small & Medium Business",
  "E-Commerce & Retail",
  "Manufacturing & Logistics",
  "Growing Company",
  "Other",
];

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  "BI & Analytics Foundation",
  "Customer & Growth Intelligence",
  "AI Agents & Enterprise BI",
  "Multiple Services / Full Discovery",
];

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialServiceParam = searchParams.get("service");
  const initialBusinessParam = searchParams.get("businessType");

  const defaultService =
    SERVICE_OPTIONS.find(
      (opt) =>
        initialServiceParam &&
        opt.toLowerCase() === initialServiceParam.toLowerCase()
    ) ?? SERVICE_OPTIONS[0];

  const defaultBusiness =
    BUSINESS_TYPES.find(
      (b) =>
        initialBusinessParam &&
        b.toLowerCase().includes(initialBusinessParam.toLowerCase())
    ) ?? "Startup";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [businessType, setBusinessType] = useState(defaultBusiness);
  const [serviceInterest, setServiceInterest] = useState(defaultService);
  const [requirements, setRequirements] = useState("");

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{
    message: string;
    enquiryId?: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError(null);
    setSuccessInfo(null);

    const payload = {
      name: name.trim(),
      email: email.trim(),
      company: company.trim(),
      businessType,
      serviceInterest,
      requirements: requirements.trim(),
      source: "contact_form" as const,
    };

    const validation = validateEnquiryPayload(payload);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const result = await submitEnquiry(payload);
      setSuccessInfo({
        message: result.message,
        enquiryId: result.enquiryId,
      });
      setName("");
      setEmail("");
      setCompany("");
      setRequirements("");
    } catch (err) {
      if (err instanceof ApiError) {
        setSubmitError(err.message);
      } else {
        setSubmitError(
          "An unexpected network error occurred while submitting your enquiry. Please try again."
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="p-6 sm:p-8">
      <div className="mb-6 border-b border-slate-200 pb-5">
        <h2 className="font-display text-2xl font-bold text-slate-900">
          Tell Us About Your Data &amp; AI Goals
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Share your current stack and objectives. Your enquiry is transmitted
          through our Cloudflare Worker API and stored securely in Supabase.
        </p>
      </div>

      {successInfo && (
        <div
          role="status"
          className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
            <div>
              <h3 className="font-semibold text-emerald-950">
                Enquiry Received Successfully
              </h3>
              <p className="mt-1 text-sm text-emerald-900">
                {successInfo.message}
              </p>
              {successInfo.enquiryId && (
                <p className="mt-2 font-mono text-xs text-emerald-700">
                  Reference ID: {successInfo.enquiryId}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            <div>
              <p className="font-semibold text-rose-950">Submission Failed</p>
              <p className="mt-1 text-rose-800">{submitError}</p>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700"
            >
              Full Name <span className="text-rose-600">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Aarav Sharma"
              required
              aria-invalid={Boolean(errors.name)}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
            />
            {errors.name && (
              <p className="mt-1.5 text-xs text-rose-600">{errors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700"
            >
              Work Email <span className="text-rose-600">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
              aria-invalid={Boolean(errors.email)}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
            />
            {errors.email && (
              <p className="mt-1.5 text-xs text-rose-600">{errors.email}</p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-company"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700"
            >
              Company / Store Name
            </label>
            <input
              id="contact-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Your company name"
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
            />
          </div>

          <div>
            <label
              htmlFor="contact-business-type"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700"
            >
              Business Stage
            </label>
            <select
              id="contact-business-type"
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 transition-colors focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
            >
              {BUSINESS_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Primary Service Interest
          </label>
          <select
            id="contact-service"
            value={serviceInterest}
            onChange={(e) => setServiceInterest(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 transition-colors focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-requirements"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Project Requirements &amp; Current Tools{" "}
            <span className="text-rose-600">*</span>
          </label>
          <textarea
            id="contact-requirements"
            rows={5}
            value={requirements}
            onChange={(e) => setRequirements(e.target.value)}
            placeholder="Describe your business goals, data sources (e.g., Excel, Shopify, Stripe, Postgres, Snowflake), and reporting needs..."
            required
            aria-invalid={Boolean(errors.requirements)}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
          />
          {errors.requirements && (
            <p className="mt-1.5 text-xs text-rose-600">
              {errors.requirements}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-700" />
            Protected by Cloudflare Workers API &amp; Supabase RLS.
          </p>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending Enquiry...
              </>
            ) : (
              <>
                Submit Project Enquiry
                <Send className="h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </form>
    </Card>
  );
}
