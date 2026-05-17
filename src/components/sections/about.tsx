"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { useLocale } from "@/lib/i18n/locale-provider";

export function AboutSection() {
  const { dict } = useLocale();
  const { about } = dict.sections;

  return (
    <section id="about" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading eyebrow={about.eyebrow} title={about.title} description={about.description} />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="glass rounded-3xl border border-border p-8">
            <ul className="space-y-4 text-muted">
              {about.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-muted">{about.focus}</p>
          </div>

          <div className="space-y-4">
            {dict.experience.slice(0, 4).map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="glass rounded-2xl border border-border p-5"
              >
                <p className="text-xs uppercase tracking-wider text-brand-300">{item.year}</p>
                <h3 className="mt-1 font-semibold">{item.title}</h3>
                <p className="text-sm text-muted">{item.organization}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
