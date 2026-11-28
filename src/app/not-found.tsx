import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-hero-glow px-4 py-24">
      <div className="bg-enterprise-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="glass-panel relative max-w-lg rounded-xl p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700">
          <Compass className="h-6 w-6" />
        </div>
        <p className="mt-5 font-mono text-xs uppercase tracking-widest text-emerald-700">
          404 • Route Not Found
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-slate-900">
          This Data Path Does Not Exist
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          The page you requested may have moved or is unavailable. Return to the
          Lekka Analytics homepage or explore our services.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Button href="/" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Button>
          <Link
            href="/contact"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
