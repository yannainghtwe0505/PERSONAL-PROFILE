"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Award, CheckCircle2, Clock3, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { certifications } from "@/lib/data/certifications";
import { useLocale } from "@/lib/i18n/locale-provider";
import type { Certification } from "@/types";
import { cn } from "@/lib/utils";

function CertificationCard({
  cert,
  index,
  labels,
}: {
  cert: Certification;
  index: number;
  labels: { verified: string; inProgress: string; viewCredential: string; expires: string };
}) {
  const clickable = Boolean(cert.credentialUrl);

  const content = (
    <>
      <div className="mb-4 flex items-start justify-between">
        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/15 text-brand-300 transition",
            clickable && "group-hover:scale-105 group-hover:bg-brand-500/25"
          )}
        >
          <Award className="h-5 w-5" />
        </div>
        <div className="flex flex-col items-end gap-2">
          <Badge variant={cert.status === "earned" ? "brand" : "outline"}>
            {cert.status === "earned" ? labels.verified : labels.inProgress}
          </Badge>
          {clickable ? (
            <ExternalLink className="h-4 w-4 text-muted opacity-0 transition group-hover:opacity-100" />
          ) : null}
        </div>
      </div>
      <p className="text-xs uppercase tracking-wider text-muted">{cert.issuer}</p>
      <h3 className="mt-2 font-semibold leading-snug">{cert.name}</h3>
      <div className="mt-4 flex items-center justify-between text-sm text-muted">
        <span className="rounded-full bg-surface px-2 py-1">{cert.badge}</span>
        <span className="inline-flex items-center gap-1 text-right">
          {cert.status === "earned" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-400" />
          ) : (
            <Clock3 className="h-4 w-4 shrink-0" />
          )}
          <span>
            {cert.issuedLabel}
            {cert.expiresLabel ? ` · ${labels.expires} ${cert.expiresLabel}` : ""}
          </span>
        </span>
      </div>
      {clickable ? (
        <p className="mt-3 text-xs text-brand-300 opacity-0 transition group-hover:opacity-100">
          {labels.viewCredential}
        </p>
      ) : null}
    </>
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.04 }}
      whileHover={{ y: clickable ? -4 : 0 }}
      className={cn(
        "glass group rounded-2xl border border-border p-6 transition",
        clickable && "cursor-pointer hover:border-brand-400/40 hover:shadow-lg hover:shadow-brand-500/10"
      )}
    >
      {clickable && cert.credentialUrl ? (
        <Link
          href={cert.credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block outline-none focus-visible:ring-2 focus-visible:ring-brand-400/50"
          aria-label={`${labels.viewCredential}: ${cert.name}`}
        >
          {content}
        </Link>
      ) : (
        content
      )}
    </motion.article>
  );
}

export function CertificationsSection() {
  const { dict } = useLocale();
  const section = dict.sections.certifications;

  return (
    <section id="certifications" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading eyebrow={section.eyebrow} title={section.title} description={section.description} />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {certifications.map((cert, index) => (
            <CertificationCard
              key={cert.id}
              cert={cert}
              index={index}
              labels={{
                verified: dict.common.verified,
                inProgress: dict.common.inProgress,
                viewCredential: dict.common.viewCredential,
                expires: dict.common.expires,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
