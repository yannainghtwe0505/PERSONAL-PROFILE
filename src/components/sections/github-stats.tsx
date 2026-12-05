"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { withBase } from "@/lib/base-path";
import { Star } from "lucide-react";
import { GithubIcon } from "@/components/icons/social";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/lib/data/site";
import { useLocale } from "@/lib/i18n/locale-provider";
import type { GitHubRepo } from "@/types";

interface GitHubUser {
  public_repos?: number;
  followers?: number;
}

export function GitHubStats() {
  const { dict } = useLocale();
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);

  useEffect(() => {
    fetch(withBase("/api/github"))
      .then((res) => (res.ok ? res.json() : { user: null, repos: [] }))
      .then((data: { user: GitHubUser | null; repos: GitHubRepo[] }) => {
        setUser(data.user);
        setRepos(data.repos ?? []);
      })
      .catch(() => {
        setUser(null);
        setRepos([]);
      });
  }, []);

  return (
    <div className="mt-12 glass rounded-3xl border border-border p-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="flex items-center gap-2 text-xl font-semibold">
            <GithubIcon className="h-5 w-5" /> {dict.github.title}
          </h3>
          <p className="mt-1 text-sm text-muted">
            {dict.github.subtitle} @{siteConfig.githubUsername}
          </p>
        </div>
        {user ? (
          <div className="flex gap-6 text-sm">
            <div>
              <p className="text-2xl font-bold">{user.public_repos ?? 0}</p>
              <p className="text-muted">{dict.common.repositories}</p>
            </div>
            <div>
              <p className="text-2xl font-bold">{user.followers ?? 0}</p>
              <p className="text-muted">{dict.common.followers}</p>
            </div>
          </div>
        ) : null}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {repos.length > 0 ? (
          repos.map((repo) => (
            <Link
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              className="rounded-xl border border-border bg-surface p-4 transition hover:border-brand-400/30"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-medium">{repo.name}</p>
                <span className="inline-flex items-center gap-1 text-xs text-muted">
                  <Star className="h-3 w-3" /> {repo.stargazers_count}
                </span>
              </div>
              <p className="mt-2 line-clamp-2 text-sm text-muted">
                {repo.description ?? dict.common.noDescription}
              </p>
              {repo.language ? (
                <Badge className="mt-3" variant="outline">
                  {repo.language}
                </Badge>
              ) : null}
            </Link>
          ))
        ) : (
          <p className="text-sm text-muted md:col-span-2 xl:col-span-3">
            {dict.common.githubApiHint}{" "}
            <Link href={siteConfig.github} className="text-brand-300 underline">
              {dict.common.myGithubProfile}
            </Link>
            .
          </p>
        )}
      </div>
    </div>
  );
}
