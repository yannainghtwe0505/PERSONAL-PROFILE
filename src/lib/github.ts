import type { GitHubRepo } from "@/types";

const GITHUB_API = "https://api.github.com";

export async function fetchGitHubRepos(username: string): Promise<GitHubRepo[]> {
  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
    };

    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const res = await fetch(`${GITHUB_API}/users/${username}/repos?sort=updated&per_page=12`, {
      headers,
      next: { revalidate: 3600 },
    });

    if (!res.ok) return [];

    const data = (await res.json()) as GitHubRepo[];
    return data.filter((repo) => !repo.name.includes("fork"));
  } catch {
    return [];
  }
}

export async function fetchGitHubUser(username: string) {
  try {
    const headers: HeadersInit = { Accept: "application/vnd.github+json" };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const res = await fetch(`${GITHUB_API}/users/${username}`, {
      headers,
      next: { revalidate: 3600 },
    });

    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}
