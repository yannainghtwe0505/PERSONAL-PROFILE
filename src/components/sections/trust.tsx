"use client";

import { SectionHeading } from "@/components/ui/section-heading";
import { certifications } from "@/lib/data/certifications";
import { techStack } from "@/lib/data/tech-stack";
import { useLocale } from "@/lib/i18n/locale-provider";
import { GitHubStats } from "@/components/sections/github-stats";

export function TrustSection() {
  const { dict } = useLocale();
  const section = dict.sections.trust;
  const techCount = Object.values(techStack).flat().length;

  return (
    <section id="trust" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow={section.eyebrow}
          title={section.title}
          description={section.description}
          align="center"
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dict.site.metrics.map((metric) => (
            <div key={metric.label} className="glass rounded-2xl border border-border p-6 text-center">
              <p className="text-3xl font-bold gradient-text">{metric.value}</p>
              <p className="mt-2 text-sm text-muted">{metric.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="glass rounded-2xl border border-border p-6 text-center">
            <p className="text-3xl font-bold">{certifications.length}</p>
            <p className="mt-2 text-sm text-muted">{dict.common.certificationsTracked}</p>
          </div>
          <div className="glass rounded-2xl border border-border p-6 text-center">
            <p className="text-3xl font-bold">{techCount}</p>
            <p className="mt-2 text-sm text-muted">{dict.common.technologiesInStack}</p>
          </div>
          <div className="glass rounded-2xl border border-border p-6 text-center">
            <p className="text-3xl font-bold">{dict.projects.length}</p>
            <p className="mt-2 text-sm text-muted">{dict.common.showcaseProjects}</p>
          </div>
        </div>

        <GitHubStats />
      </div>
    </section>
  );
}