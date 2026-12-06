import type {
  BlogPost,
  Course,
  ExperienceItem,
  Project,
  ProjectCategory,
  Service,
} from "@/types";

export type Locale = "en" | "ja";

export const locales: Locale[] = ["en", "ja"];
export const defaultLocale: Locale = "en";

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteCopy {
  title: string;
  tagline: string;
  headline: string;
  subheadline: string;
  nav: NavItem[];
  metrics: { label: string; value: string }[];
}

export interface SectionCopy {
  eyebrow: string;
  title: string;
  description: string;
}

export interface Dictionary {
  locale: Locale;
  site: SiteCopy;
  common: {
    hireMe: string;
    contact: string;
    viewProjects: string;
    github: string;
    linkedin: string;
    loading: string;
    all: string;
    verified: string;
    inProgress: string;
    viewCredential: string;
    expires: string;
    getStarted: string;
    idealFor: string;
    comingSoon: string;
    notifyMe: string;
    sendMessage: string;
    backToHome: string;
    fullArticleSoon: string;
    viewAllArticles: string;
    techStack: string;
    architecture: string;
    features: string;
    impact: string;
    liveDemo: string;
    connectDirectly: string;
    scheduleCall: string;
    joinWaitlist: string;
    emailPlaceholder: string;
    namePlaceholder: string;
    messagePlaceholder: string;
    search: string;
    noResults: string;
    navigate: string;
    links: string;
    jumpTo: string;
    rightsReserved: string;
    certificationsTracked: string;
    technologiesInStack: string;
    showcaseProjects: string;
    repositories: string;
    followers: string;
    noDescription: string;
    githubApiHint: string;
    myGithubProfile: string;
  };
  filters: Record<"All" | ProjectCategory, string>;
  techCategories: Record<keyof typeof import("@/lib/data/tech-stack").techStack, string>;
  sections: {
    about: SectionCopy & { highlights: string[]; focus: string };
    certifications: SectionCopy;
    projects: SectionCopy;
    services: SectionCopy;
    courses: SectionCopy & { waitlistLabel: string };
    stack: SectionCopy;
    journey: SectionCopy;
    trust: SectionCopy;
    blog: SectionCopy;
    contact: SectionCopy & { connectTitle: string };
    blogPage: SectionCopy;
  };
  projects: Project[];
  services: Service[];
  courses: Course[];
  experience: ExperienceItem[];
  blogPosts: BlogPost[];
  commandPalette: { searchPlaceholder: string };
  toasts: {
    waitlist: string;
    waitlistAlready: string;
    contact: string;
    failed: string;
  };
  github: {
    title: string;
    subtitle: string;
  };
}
