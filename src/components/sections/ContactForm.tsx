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
  const [phone, setPhone] = useState("");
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
      phone: phone.trim() || undefined,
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
      setPhone("");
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

  if (successInfo) {
    return (
      <Card className="flex h-full w-full flex-col items-center justify-center p-8 sm:p-12">
        <div role="status" className="mx-auto max-w-lg text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h2 className="mt-5 font-display text-2xl font-bold text-slate-900">
            Success! Enquiry Submitted
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            We have received your details and will let you know within 24 hours.
          </p>
          {successInfo.enquiryId && (
            <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 font-mono text-xs text-slate-700">
              <span className="font-semibold text-slate-900">Reference ID:</span>
              <span className="text-emerald-700">{successInfo.enquiryId}</span>
            </div>
          )}
          <div className="mt-7 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={() => setSuccessInfo(null)}
              className="text-xs font-semibold text-emerald-700 underline underline-offset-4 hover:text-emerald-900 cursor-pointer"
            >
              Submit another enquiry
            </button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="flex h-full w-full flex-col p-6 sm:p-8">
      <div className="mb-6 border-b border-slate-200 pb-5">
        <h2 className="font-display text-2xl font-bold text-slate-900">
          Tell Us About Your Data &amp; AI Goals
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Share your requirements below and we will get back to you within 24
          hours.
        </p>
      </div>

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

      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-1 flex-col justify-between gap-5"
      >
        <div className="space-y-5">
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
              htmlFor="contact-phone"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700"
            >
              Contact Number <span className="font-normal lowercase text-slate-400">(optional)</span>
            </label>
            <input
              id="contact-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              aria-invalid={Boolean(errors.phone)}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
            />
            {errors.phone && (
              <p className="mt-1.5 text-xs text-rose-600">{errors.phone}</p>
            )}
          </div>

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
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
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
        </div>

        <div className="space-y-3 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-gradient-to-r from-emerald-500 via-teal-600 to-emerald-600 px-6 py-3.5 text-sm sm:text-base font-bold tracking-wide text-white shadow-[0_10px_28px_-6px_rgba(16,185,129,0.55)] ring-1 ring-emerald-400/50 transition-all duration-200 hover:from-emerald-400 hover:via-teal-500 hover:to-emerald-500 hover:shadow-[0_14px_32px_-6px_rgba(16,185,129,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                Submit
                <Send className="h-4 w-4" />
              </>
            )}
          </button>

          <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-700" />
            Protected by Cloudflare
          </p>
        </div>
      </form>
    </Card>
  );
}
