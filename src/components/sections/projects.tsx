"use client";

import { useMemo, useState } from "react";
import Image from "next/image";

import { withBase } from "@/lib/base-path";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons/social";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Project, ProjectCategory } from "@/types";
import { ProjectModal } from "@/components/features/project-modal";
import { useLocale } from "@/lib/i18n/locale-provider";

const filterKeys: Array<"All" | ProjectCategory> = [
  "All",
  "AI",
  "Cloud",
  "Fullstack",
  "SaaS",
  "Java",
  "AWS",
];

export function ProjectsSection() {
  const { dict } = useLocale();
  const [active, setActive] = useState<(typeof filterKeys)[number]>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = useMemo(
    () =>
      active === "All"
        ? dict.projects
        : dict.projects.filter((p) => p.category.includes(active)),
    [active, dict.projects]
  );

  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow={dict.sections.projects.eyebrow}
          title={dict.sections.projects.title}
          description={dict.sections.projects.description}
        />

        <div className="mt-8 flex flex-wrap gap-2">
          {filterKeys.map((filter) => (
            <Button
              key={filter}
              size="sm"
              variant={active === filter ? "default" : "secondary"}
              onClick={() => setActive(filter)}
            >
              {dict.filters[filter]}
            </Button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="glass group cursor-pointer overflow-hidden rounded-2xl border border-border transition hover:border-brand-400/30"
              onClick={() => setSelected(project)}
            >
              <div className="relative h-44 overflow-hidden border-b border-border bg-gradient-to-br from-brand-500/20 to-accent/20">
                <Image
                  src={withBase(project.image)}
                  alt={project.title}
                  fill
                  unoptimized={project.image.endsWith(".svg")}
                  className="object-contain p-6"
                />
              </div>
              <div className="p-6">
                <div className="mb-3 flex flex-wrap gap-2">
                  {project.category.map((cat) => (
                    <Badge key={cat} variant="outline">
                      {cat}
                    </Badge>
                  ))}
                </div>
                <h3 className="text-lg font-semibold">{project.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm text-muted">{project.description}</p>
                <div className="mt-4 flex gap-2">
                  {project.githubUrl ? (
                    <Button asChild size="sm" variant="ghost" onClick={(e) => e.stopPropagation()}>
                      <Link href={project.githubUrl} target="_blank">
                        <GithubIcon className="h-4 w-4" />
                      </Link>
                    </Button>
                  ) : null}
                  {project.liveUrl ? (
                    <Button asChild size="sm" variant="ghost" onClick={(e) => e.stopPropagation()}>
                      <Link href={project.liveUrl} target="_blank">
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    </Button>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selected}
        onClose={() => setSelected(null)}
        labels={{
          techStack: dict.common.techStack,
          architecture: dict.common.architecture,
          features: dict.common.features,
          impact: dict.common.impact,
          liveDemo: dict.common.liveDemo,
          github: dict.common.github,
        }}
      />
    </section>
  );
}