"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { techStack } from "@/lib/data/tech-stack";
import { useLocale } from "@/lib/i18n/locale-provider";

export function TechStackSection() {
  const { dict } = useLocale();
  const section = dict.sections.stack;
  const categories = Object.entries(techStack) as [
    keyof typeof techStack,
    string[],
  ][];

  return (
    <section id="stack" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading eyebrow={section.eyebrow} title={section.title} description={section.description} />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {categories.map(([category, items], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="glass rounded-2xl border border-border p-6"
            >
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-brand-300">
                {dict.techCategories[category]}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <Badge key={item} variant="outline">
                    {item}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
