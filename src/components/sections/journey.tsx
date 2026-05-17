"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLocale } from "@/lib/i18n/locale-provider";

export function JourneySection() {
  const { dict } = useLocale();
  const section = dict.sections.journey;

  return (
    <section id="journey" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading eyebrow={section.eyebrow} title={section.title} description={section.description} />

        <div className="relative mt-12 space-y-8 before:absolute before:left-4 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-surface-hover md:before:left-1/2">
          {dict.experience.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`relative grid md:grid-cols-2 md:gap-8 ${index % 2 === 1 ? "md:text-right" : ""}`}
            >
              <div className={`${index % 2 === 1 ? "md:order-2 md:pl-8" : "md:pr-8"}`}>
                <span className="absolute left-0 flex h-8 w-8 items-center justify-center rounded-full border border-brand-400/40 bg-background text-xs text-brand-300 md:left-1/2 md:-translate-x-1/2">
                  {index + 1}
                </span>
              </div>
              <article
                className={`glass ml-12 rounded-2xl border border-border p-6 md:ml-0 ${
                  index % 2 === 1 ? "md:order-1" : ""
                }`}
              >
                <p className="text-xs uppercase tracking-wider text-brand-300">{item.year}</p>
                <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-muted">{item.organization}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
              </article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}