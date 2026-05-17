"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/social";
import { siteConfig } from "@/lib/data/site";
import { useLocale } from "@/lib/i18n/locale-provider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function HeroSection() {
  const { dict } = useLocale();

  return (
    <section className="hero-grid relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <Badge variant="brand" className="mb-6">
            {dict.site.title}
          </Badge>
          <h1 className="max-w-4xl text-4xl font-bold tracking-tight md:text-6xl">
            <span className="gradient-text">{dict.site.headline}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{dict.site.subheadline}</p>
          <p className="mt-4 max-w-2xl text-base text-muted">{dict.site.tagline}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="#projects">
                {dict.common.viewProjects} <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="#contact">{dict.common.hireMe}</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="#contact">{dict.common.contact}</Link>
            </Button>
            <Button asChild variant="ghost">
              <Link href={siteConfig.github} target="_blank">
                <GithubIcon className="h-4 w-4" /> {dict.common.github}
              </Link>
            </Button>
            <Button asChild variant="ghost">
              <Link href={siteConfig.linkedin} target="_blank">
                <LinkedinIcon className="h-4 w-4" /> {dict.common.linkedin}
              </Link>
            </Button>
          </div>
        </motion.div>

        <div className="mt-12 flex flex-wrap gap-2">
          {siteConfig.techBadges.map((tech, i) => (
            <motion.div
              key={tech}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.05 }}
            >
              <Badge variant="outline" className="animate-pulse [animation-duration:3s]">
                {tech}
              </Badge>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
