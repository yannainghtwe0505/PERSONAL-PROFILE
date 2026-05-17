"use client";

import Link from "next/link";
import { Project } from "@/types";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons/social";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  labels: {
    techStack: string;
    architecture: string;
    features: string;
    impact: string;
    liveDemo: string;
    github: string;
  };
}

export function ProjectModal({ project, onClose, labels }: ProjectModalProps) {
  return (
    <Dialog open={!!project} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[85vh] overflow-y-auto">
        {project ? (
          <div>
            <div className="flex flex-wrap gap-2">
              {project.category.map((cat) => (
                <Badge key={cat} variant="outline">
                  {cat}
                </Badge>
              ))}
            </div>
            <h2 className="mt-4 text-2xl font-bold">{project.title}</h2>
            <p className="mt-3 text-muted">{project.description}</p>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="font-semibold">{labels.techStack}</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-semibold">{labels.architecture}</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
                  {project.architecture.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="font-semibold">{labels.features}</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
                {project.features.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {project.aiUsage ? (
              <p className="mt-6 rounded-xl border border-brand-500/20 bg-brand-500/10 p-4 text-sm">
                <span className="font-semibold text-brand-300">AI: </span>
                {project.aiUsage}
              </p>
            ) : null}

            <p className="mt-4 text-sm text-muted">
              <span className="font-semibold text-foreground">{labels.impact}: </span>
              {project.impact}
            </p>

            <div className="mt-6 flex gap-3">
              {project.githubUrl ? (
                <Button asChild variant="secondary">
                  <Link href={project.githubUrl} target="_blank">
                    <GithubIcon className="h-4 w-4" /> {labels.github}
                  </Link>
                </Button>
              ) : null}
              {project.liveUrl ? (
                <Button asChild>
                  <Link href={project.liveUrl} target="_blank">
                    <ExternalLink className="h-4 w-4" /> {labels.liveDemo}
                  </Link>
                </Button>
              ) : null}
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
