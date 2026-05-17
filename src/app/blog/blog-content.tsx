"use client";

import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { useLocale } from "@/lib/i18n/locale-provider";

export function BlogContent() {
  const { dict } = useLocale();
  const section = dict.sections.blogPage;

  return (
    <main className="mx-auto max-w-7xl px-4 pb-20 pt-28 md:px-6">
      <SectionHeading eyebrow={section.eyebrow} title={section.title} description={section.description} />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {dict.blogPosts.map((post) => (
          <article key={post.slug} className="glass rounded-2xl border border-border p-6">
            <Badge variant="outline">{post.category}</Badge>
            <h2 className="mt-4 text-xl font-semibold">{post.title}</h2>
            <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
            <p className="mt-4 text-xs text-muted">
              {post.date} · {post.readTime}
            </p>
            <p className="mt-4 text-sm text-brand-300">{dict.common.fullArticleSoon}</p>
          </article>
        ))}
      </div>

      <Link href="/" className="mt-10 inline-block text-sm text-brand-300 hover:underline">
        {dict.common.backToHome}
      </Link>
    </main>
  );
}
