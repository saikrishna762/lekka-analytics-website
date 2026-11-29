import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ProofAndCredentials() {
  const featuredProjects = PORTFOLIO_PROJECTS.slice(0, 3);

  return (
    <section className="border-t border-slate-300/70 bg-[#dfe7f0] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Real AI, BI & Data Engineering Work"
          description="Explore production-ready Power BI, Tableau, Python, SQL, and automation systems."
        />

        {/* Clean 3-column image + description tiles */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {featuredProjects.map((proj) => (
            <article
              key={proj.id}
              className="glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c1f2c]">
                <Image
                  src={proj.image}
                  alt={proj.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#091824]/85 via-transparent to-transparent" />
                <span className="absolute left-3.5 top-3.5 rounded-md border border-white/20 bg-[#091824]/85 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                  {proj.badge}
                </span>
                <span className="absolute bottom-3 left-3.5 font-mono text-xs font-medium text-white">
                  {proj.impactMetric}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    {proj.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {proj.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
                  {proj.githubUrl ? (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-blue-700 hover:underline"
                    >
                      GitHub
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-slate-500">
                      Case Study
                    </span>
                  )}

                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                  >
                    View Project
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button href="/projects" variant="primary" size="md">
            Projects
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
