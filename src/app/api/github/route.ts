import { NextResponse } from "next/server";
import { fetchGitHubRepos, fetchGitHubUser } from "@/lib/github";
import { siteConfig } from "@/lib/data/site";

export async function GET() {
  const [user, repos] = await Promise.all([
    fetchGitHubUser(siteConfig.githubUsername),
    fetchGitHubRepos(siteConfig.githubUsername),
  ]);

  return NextResponse.json({ user, repos });
}
