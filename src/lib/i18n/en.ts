import { projects } from "@/lib/data/projects";
import { services } from "@/lib/data/services";
import { courses } from "@/lib/data/courses";
import { experience } from "@/lib/data/experience";
import { blogPosts } from "@/lib/data/blog";
import type { Dictionary } from "./types";

export const en: Dictionary = {
  locale: "en",
  site: {
    title: "AI-Aligned Full Stack Developer",
    tagline:
      "I build AI-powered fullstack applications, cloud-native systems, and scalable SaaS platforms.",
    headline: "Building AI-Powered Cloud Applications & SaaS Products",
    subheadline:
      "Senior Full Stack Engineer specializing in AI systems, Java/Spring, cloud architecture, and scalable SaaS platforms.",
    nav: [
      { label: "About", href: "#about" },
      { label: "Certifications", href: "#certifications" },
      { label: "Projects", href: "#projects" },
      { label: "Services", href: "#services" },
      { label: "Courses", href: "#courses" },
      { label: "Stack", href: "#stack" },
      { label: "Journey", href: "#journey" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "#contact" },
    ],
    metrics: [
      { label: "Certifications", value: "15" },
      { label: "Technologies", value: "20+" },
      { label: "Enterprise Experience", value: "5+ yrs" },
      { label: "AI/Cloud Focus", value: "2024+" },
    ],
  },
  common: {
    hireMe: "Hire Me",
    contact: "Contact",
    viewProjects: "View Projects",
    github: "GitHub",
    linkedin: "LinkedIn",
    loading: "Loading",
    all: "All",
    verified: "Verified",
    inProgress: "In Progress",
    viewCredential: "View credential",
    expires: "exp.",
    getStarted: "Get Started",
    idealFor: "Ideal for",
    comingSoon: "Coming Soon",
    notifyMe: "Notify Me",
    sendMessage: "Send Message",
    backToHome: "← Back to home",
    fullArticleSoon: "Full article coming soon",
    viewAllArticles: "View all articles",
    techStack: "Tech Stack",
    architecture: "Architecture",
    features: "Features",
    impact: "Impact",
    liveDemo: "Live Demo",
    connectDirectly: "Connect directly",
    scheduleCall: "Schedule a call (Calendly)",
    joinWaitlist: "Join the course waitlist",
    emailPlaceholder: "you@email.com",
    namePlaceholder: "Your name",
    messagePlaceholder: "Tell me about your project, role, or idea...",
    search: "Search",
    noResults: "No results found.",
    navigate: "Navigate",
    links: "Links",
    jumpTo: "Jump to section or link...",
    rightsReserved: "All rights reserved.",
    certificationsTracked: "Certifications tracked",
    technologiesInStack: "Technologies in stack",
    showcaseProjects: "Showcase projects",
    repositories: "Repositories",
    followers: "Followers",
    noDescription: "No description",
    githubApiHint: "GitHub repositories will appear here when the API is reachable. Visit",
    myGithubProfile: "my GitHub profile",
  },
  filters: {
    All: "All",
    AI: "AI",
    Cloud: "Cloud",
    Fullstack: "Fullstack",
    SaaS: "SaaS",
    Java: "Java",
    AWS: "AWS",
  },
  techCategories: {
    frontend: "Frontend",
    backend: "Backend",
    cloud: "Cloud",
    ai: "AI",
    database: "Database",
  },
  sections: {
    about: {
      eyebrow: "About",
      title: "Engineering credibility meets AI product thinking",
      description:
        "I combine enterprise engineering discipline with modern AI, cloud, and SaaS product development.",
      highlights: [
        "Senior Software Engineer with enterprise backend expertise",
        "AI-aligned full stack developer building modern SaaS products",
        "Cloud-native engineer focused on AWS and containerized systems",
        "Automation-focused developer integrating AI agents and workflows",
        "Deep Java/Spring expertise with modern React/Next.js frontends",
      ],
      focus:
        "My focus spans Java/Spring systems, AWS cloud architecture, AI engineering with RAG and agents, scalable SaaS design, automation workflows, and modern tooling including MCP-compatible development.",
    },
    certifications: {
      eyebrow: "Certifications",
      title: "Verified technical credentials",
      description:
        "All certifications from my LinkedIn profile — sorted newest first. Click a badge to open the credential.",
    },
    projects: {
      eyebrow: "Projects",
      title: "Production-minded builds across AI, cloud, and SaaS",
      description:
        "Selected projects showcasing architecture, business impact, and modern engineering practices.",
    },
    services: {
      eyebrow: "Services",
      title: "Premium engineering services for startups and enterprises",
      description:
        "From AI SaaS MVPs to enterprise backends and cloud architecture — built for scale and credibility.",
    },
    courses: {
      eyebrow: "Courses",
      title: "Digital products and learning content — coming soon",
      description:
        "Future courses on AI engineering, AWS, Spring Boot, SaaS architecture, and interview preparation.",
      waitlistLabel: "Join the course waitlist",
    },
    stack: {
      eyebrow: "Tech Stack",
      title: "A modern, full-spectrum engineering toolkit",
      description:
        "Frontend, backend, cloud, AI, and data technologies used to build production systems.",
    },
    journey: {
      eyebrow: "Journey",
      title: "From enterprise engineering to AI SaaS building",
      description:
        "A continuous path of certifications, cloud learning, and product-focused engineering.",
    },
    trust: {
      eyebrow: "Trust",
      title: "Credibility backed by metrics and open work",
      description: "Certifications, technologies, projects, and public engineering activity.",
    },
    blog: {
      eyebrow: "Blog",
      title: "Insights on AI, cloud, and SaaS engineering",
      description:
        "Future-ready blog architecture for technical writing on engineering, architecture, and career growth.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's build AI-powered products together.",
      description:
        "Open to consulting, full-time opportunities, SaaS collaborations, and premium project work.",
      connectTitle: "Connect directly",
    },
    blogPage: {
      eyebrow: "Blog",
      title: "Engineering notes and product thinking",
      description:
        "A future-ready blog covering AI, cloud, backend systems, SaaS architecture, and career growth.",
    },
  },
  projects,
  services,
  courses,
  experience,
  blogPosts,
  commandPalette: {
    searchPlaceholder: "Jump to section or link...",
  },
  toasts: {
    waitlist: "You're on the waitlist! I'll notify you when courses launch.",
    waitlistAlready: "You're already on the waitlist. I'll let you know when courses launch.",
    contact: "Thanks, your message is sent. I'll reply by email.",
    failed: "Couldn't send. Check your connection and try again.",
  },
  github: {
    title: "GitHub Activity",
    subtitle: "Live data from",
  },
};
