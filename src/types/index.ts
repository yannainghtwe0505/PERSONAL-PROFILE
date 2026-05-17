export type ProjectCategory =
  | "AI"
  | "Cloud"
  | "Fullstack"
  | "SaaS"
  | "Java"
  | "AWS";

export interface Project {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory[];
  techStack: string[];
  architecture: string[];
  features: string[];
  aiUsage?: string;
  impact: string;
  githubUrl?: string;
  liveUrl?: string;
  image: string;
  featured?: boolean;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  status: "earned" | "preparing";
  /** ISO date for sorting, e.g. 2025-11-01 */
  issuedDate: string;
  /** Display label, e.g. Nov 2025 */
  issuedLabel: string;
  expiresLabel?: string;
  badge: string;
  credentialUrl?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  idealFor: string;
  icon: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  topics: string[];
  status: "coming-soon";
}

export interface ExperienceItem {
  id: string;
  year: string;
  title: string;
  organization: string;
  description: string;
  type: "work" | "learning" | "certification" | "saas";
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  topics: string[];
  updated_at: string;
}
