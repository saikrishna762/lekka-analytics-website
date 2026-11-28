import React from "react";

type BadgeVariant = "default" | "accent" | "sample" | "success" | "outline";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  default:
    "bg-slate-200/80 text-slate-800 border border-slate-300",
  accent:
    "bg-teal-50 text-teal-900 border border-teal-300",
  sample:
    "bg-amber-50 text-amber-900 border border-amber-300",
  success:
    "bg-emerald-50 text-emerald-900 border border-emerald-300",
  outline:
    "bg-transparent text-slate-800 border border-slate-300",
};

export function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
