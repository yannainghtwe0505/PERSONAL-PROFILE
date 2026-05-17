"use client";

import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/lib/i18n/locale-provider";

export function BlogPreviewSection() {
  const { dict } = useLocale();
  const section = dict.sections.blog;

  return (
    <section id="blog" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow={section.eyebrow}
          title={section.title}
          description={section.description}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {dict.blogPosts.slice(0, 3).map((post) => (
            <article key={post.slug} className="glass rounded-2xl border border-border p-6">
              <Badge variant="outline">{post.category}</Badge>
              <h3 className="mt-4 text-lg font-semibold">{post.title}</h3>
              <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
              <p className="mt-4 text-xs text-muted">
                {post.date} · {post.readTime}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <Button asChild variant="secondary">
            <Link href="/blog">{dict.common.viewAllArticles}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
