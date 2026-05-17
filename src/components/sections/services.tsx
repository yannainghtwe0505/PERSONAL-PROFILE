"use client";

import {
  Brain,
  Building,
  Cloud,
  Globe,
  GraduationCap,
  Layers,
  Plug,
  Rocket,
  Server,
  Zap,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/lib/i18n/locale-provider";
import Link from "next/link";

const iconMap = {
  Brain,
  Layers,
  Cloud,
  Server,
  Zap,
  Plug,
  Rocket,
  Globe,
  Building,
  GraduationCap,
};

export function ServicesSection() {
  const { dict } = useLocale();
  const section = dict.sections.services;

  return (
    <section id="services" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow={section.eyebrow}
          title={section.title}
          description={section.description}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {dict.services.map((service) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap] ?? Brain;
            return (
              <article
                key={service.id}
                className="glass flex flex-col rounded-2xl border border-border p-6 transition hover:border-brand-400/30"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/15 text-brand-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold">{service.title}</h3>
                <p className="mt-2 text-sm text-muted">{service.description}</p>
                <ul className="mt-4 space-y-2 text-sm text-muted">
                  {service.features.map((feature) => (
                    <li key={feature}>• {feature}</li>
                  ))}
                </ul>
                <p className="mt-4 text-xs uppercase tracking-wider text-brand-300">{dict.common.idealFor}</p>
                <p className="text-sm text-muted">{service.idealFor}</p>
                <Button asChild className="mt-6">
                  <Link href="#contact">{dict.common.getStarted}</Link>
                </Button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
