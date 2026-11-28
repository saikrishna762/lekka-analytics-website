import React from "react";
import Image from "next/image";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#1e3a4f] bg-[#0c1f2c] text-white">
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/executive-cta-bg.jpg"
          alt=""
          fill
          priority
          aria-hidden="true"
          className="object-cover object-center opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#091824]/92 via-[#0c1f2c]/78 to-[#0c1f2c]/55" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-3xl">
          <span className="mb-4 inline-flex items-center gap-1.5 rounded-md border border-emerald-400/35 bg-emerald-950/70 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
            {eyebrow}
          </span>
          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl sm:leading-[1.1]">
            {title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
            {description}
          </p>
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}
