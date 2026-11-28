import React from "react";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, ExternalLink, FolderGit2 } from "lucide-react";
import { PORTFOLIO_PROJECTS, VERIFIED_CREDENTIALS } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ProofAndCredentials() {
  const featuredProjects = PORTFOLIO_PROJECTS.slice(0, 4);

  return (
    <section className="border-t border-slate-300/70 bg-[#dfe7f0] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects & Credentials"
          title="Real Data Analytics Systems — Verified in Code & Credentials"
          description="Instead of fabricated quotes or fake logos, inspect actual Power BI, Tableau, Python, SQL, and Data Warehouse projects built by Founder Sai Krishna."
        />

        {/* Featured Projects */}
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {featuredProjects.map((proj) => (
            <Card key={proj.id} hover className="flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="accent">{proj.badge}</Badge>
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-blue-700 hover:text-blue-900"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" />
                      GitHub
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                  {proj.title}
                </h3>
                <p className="mt-1.5 font-mono text-xs font-semibold text-emerald-700">
                  {proj.impactMetric}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {proj.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {proj.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                >
                  Details
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Card>
          ))}
        </div>

        {/* Verified Credentials Strip */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VERIFIED_CREDENTIALS.map((cred) => (
            <div
              key={cred.title}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                <Award className="h-4 w-4 shrink-0" />
                <span>{cred.issuer}</span>
              </div>
              <p className="mt-2 font-display text-sm font-bold text-slate-900">
                {cred.title}
              </p>
              <p className="mt-1 flex items-start gap-1.5 text-xs text-slate-600">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                <span>{cred.detail}</span>
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button href="/projects" variant="primary" size="md">
            Projects
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button href="/contact" variant="secondary" size="md">
            Book Free Consultation
          </Button>
        </div>
      </div>
    </section>
  );
}
