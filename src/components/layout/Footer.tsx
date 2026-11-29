import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ExternalLink, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { FOOTER_NAV, SITE_CONFIG } from "@/data/navigation";
import { BrandMark } from "./Navbar";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-[#1e3a4f] bg-[#091824] text-slate-300">
      <Image
        src="/images/executive-cta-bg.jpg"
        alt=""
        fill
        aria-hidden="true"
        className="pointer-events-none object-cover opacity-55"
      />
      <div className="pointer-events-none absolute inset-0 bg-[#091824]/70" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark />
              <div>
                <p className="font-display text-lg font-bold text-white">
                  {SITE_CONFIG.name}
                </p>
                <p className="text-xs font-medium text-emerald-400">
                  {SITE_CONFIG.tagline}
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Artificial Intelligence, Business Intelligence, Cloud Data
              Engineering, and Predictive Analytics built for startups,
              e-commerce brands, and growing companies.
            </p>
            <div className="mt-5 space-y-2 text-xs text-slate-400">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-2 transition-colors hover:text-emerald-300"
              >
                <Mail className="h-3.5 w-3.5 text-emerald-400" />
                {SITE_CONFIG.email}
              </a>
              <a
                href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 transition-colors hover:text-emerald-300"
              >
                <Phone className="h-3.5 w-3.5 text-sky-400" />
                {SITE_CONFIG.phone}
              </a>
              <a
                href={SITE_CONFIG.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-emerald-300"
              >
                <ExternalLink className="h-3.5 w-3.5 text-sky-400" />
                Founder: {SITE_CONFIG.founder} (LinkedIn)
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-slate-400" />
                {SITE_CONFIG.location}
              </p>
              <p className="flex items-center gap-2 text-slate-500">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                Transparent workflows — plain-language reporting with zero vanity metrics.
              </p>
            </div>
          </div>

          {/* Links columns */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_NAV.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Analytics &amp; BI
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_NAV.capabilities.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              AI, Automation &amp; Cloud
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_NAV.aiAndCloud.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-8 pb-16 text-xs text-slate-300 sm:flex-row sm:items-center sm:pb-4 lg:pr-52">
          <p>
            © {year} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p>
            Artificial Intelligence • Business Intelligence • Cloud Data Engineering • Automation
          </p>
        </div>
      </div>
    </footer>
  );
}
