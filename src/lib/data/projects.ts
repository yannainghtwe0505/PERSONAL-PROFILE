import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "flowmind-ai",
    title: "FlowMind AI",
    description:
      "Production-oriented AI workflow automation SaaS for Japanese SMEs with RAG, multi-tenant orgs, and Stripe billing.",
    category: ["AI", "SaaS", "Fullstack", "Java"],
    techStack: ["Java 21", "Spring Boot 3", "Next.js 15", "PostgreSQL", "pgvector", "OpenAI"],
    architecture: ["Multi-tenant JWT API", "RAG pipeline", "ECS-ready Docker stack"],
    features: ["Document ingestion", "Workflow automation", "AI chat with RAG", "Stripe subscriptions"],
    aiUsage: "OpenAI embeddings + RAG for domain-specific Q&A across uploaded documents.",
    impact: "End-to-end SaaS platform demonstrating enterprise AI product architecture.",
    githubUrl: "https://github.com/yannainghtwe0505/",
    image: "/projects/flowmind.svg",
    featured: true,
  },
  {
    id: "skillforge-ai",
    title: "SkillForge AI",
    description:
      "AI-powered learning platform with personalized skill roadmaps, assessments, and progress tracking.",
    category: ["AI", "SaaS", "Fullstack"],
    techStack: ["Next.js", "TypeScript", "OpenAI", "PostgreSQL", "Tailwind"],
    architecture: ["Server components", "AI tutoring engine", "Progress analytics"],
    features: ["Adaptive learning paths", "AI mentor chat", "Skill assessments"],
    aiUsage: "LLM-driven tutoring and personalized curriculum generation.",
    impact: "Demonstrates AI-native edtech SaaS MVP architecture.",
    image: "/projects/skillforge.svg",
    featured: true,
  },
  {
    id: "cloud-native-api",
    title: "Cloud-Native Microservices Platform",
    description:
      "Scalable Spring Boot microservices with Docker, CI/CD, and AWS deployment patterns.",
    category: ["Cloud", "Java", "AWS"],
    techStack: ["Java", "Spring Boot", "Docker", "AWS", "PostgreSQL", "Redis"],
    architecture: ["REST APIs", "Containerized services", "Health checks & observability"],
    features: ["Auth service", "API gateway patterns", "Caching layer"],
    impact: "Enterprise-grade backend patterns for high-availability systems.",
    image: "/projects/cloud.svg",
    featured: true,
  },
  {
    id: "automation-hub",
    title: "Business Automation Hub",
    description:
      "Internal automation toolkit integrating APIs, webhooks, and AI agents for workflow orchestration.",
    category: ["AI", "Fullstack", "SaaS"],
    techStack: ["Node.js", "TypeScript", "OpenAI", "MCP", "Docker"],
    architecture: ["Event-driven workflows", "Agent tool routing", "Webhook integrations"],
    features: ["Slack notifications", "Scheduled jobs", "AI task agents"],
    aiUsage: "MCP-compatible agents for automating repetitive business tasks.",
    impact: "Reduces manual ops work through intelligent automation pipelines.",
    image: "/projects/automation.svg",
  },
  {
    id: "enterprise-portal",
    title: "Enterprise Admin Portal",
    description:
      "Full-stack enterprise dashboard with role-based access, reporting, and audit trails.",
    category: ["Fullstack", "Java"],
    techStack: ["Java", "Spring Security", "React", "Oracle DB", "REST"],
    architecture: ["RBAC", "Audit logging", "Modular domain services"],
    features: ["User management", "Reports", "Audit history"],
    impact: "Production patterns for regulated enterprise environments.",
    image: "/projects/enterprise.svg",
  },
  {
    id: "aws-learning-lab",
    title: "AWS Certification Lab",
    description:
      "Hands-on AWS practice environment covering serverless, containers, and AI services.",
    category: ["AWS", "Cloud"],
    techStack: ["AWS Lambda", "S3", "DynamoDB", "API Gateway", "Bedrock"],
    architecture: ["Serverless", "IaC templates", "Cost-optimized dev stacks"],
    features: ["Lab exercises", "Architecture diagrams", "Deployment scripts"],
    impact: "Structured cloud learning aligned with AWS certification paths.",
    image: "/projects/aws-lab.svg",
  },
];
