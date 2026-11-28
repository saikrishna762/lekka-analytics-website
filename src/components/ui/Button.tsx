import Link from "next/link";
import React from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type LinkButtonProps = BaseProps & {
  href: string;
  onClick?: never;
  type?: never;
  disabled?: never;
};

type NativeButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-emerald-600 via-teal-600 to-teal-700 text-white shadow-[0_6px_20px_-6px_rgba(15,118,110,0.55)] hover:from-emerald-500 hover:via-teal-500 hover:to-teal-600 border border-emerald-400/30",
  secondary:
    "bg-[#f8fafc] text-slate-900 border border-slate-300 shadow-xs hover:border-slate-400 hover:bg-white",
  ghost:
    "bg-transparent text-slate-700 hover:text-slate-950 hover:bg-slate-200/60 border border-transparent",
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-xs rounded-md",
  md: "px-5 py-2.5 text-sm rounded-lg",
  lg: "px-6 py-3.5 text-sm sm:text-base rounded-lg",
};

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className = "",
    children,
  } = props;

  const classes = `inline-flex items-center justify-center gap-2 font-semibold tracking-tight transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer ${VARIANT_STYLES[variant]} ${SIZE_STYLES[size]} ${className}`;

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  const { href: _unused, variant: _v, size: _s, ...buttonAttrs } = props as NativeButtonProps;
  void _unused;
  void _v;
  void _s;

  return (
    <button className={classes} {...buttonAttrs}>
      {children}
    </button>
  );
}
