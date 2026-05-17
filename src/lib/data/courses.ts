import type { Course } from "@/types";

export const courses: Course[] = [
  {
    id: "ai-engineering",
    title: "AI Engineering Masterclass",
    description: "Build production AI systems with RAG, agents, and MCP integrations.",
    topics: ["RAG", "Agents", "MCP", "Prompt engineering", "Evaluation"],
    status: "coming-soon",
  },
  {
    id: "aws-notes",
    title: "AWS Certification Notes",
    description: "Structured study guides for Cloud Practitioner, Developer Associate, and AI Practitioner.",
    topics: ["EC2", "Lambda", "S3", "Bedrock", "Exam strategies"],
    status: "coming-soon",
  },
  {
    id: "spring-boot",
    title: "Spring Boot Production Guide",
    description: "From REST APIs to microservices with security, testing, and deployment.",
    topics: ["Spring Boot 3", "Security", "JPA", "Testing", "Docker"],
    status: "coming-soon",
  },
  {
    id: "fullstack-roadmap",
    title: "Fullstack Learning Roadmap",
    description: "A practical path from Java backend to modern React/Next.js frontends.",
    topics: ["Java", "React", "Next.js", "TypeScript", "System design"],
    status: "coming-soon",
  },
  {
    id: "saas-architecture",
    title: "SaaS Architecture Tutorials",
    description: "Multi-tenant design, billing, auth, and scaling patterns for SaaS founders.",
    topics: ["Multi-tenancy", "Stripe", "Auth", "Observability", "CI/CD"],
    status: "coming-soon",
  },
  {
    id: "interview-prep",
    title: "Interview Preparation Content",
    description: "Technical interview prep for fullstack, cloud, and AI engineering roles.",
    topics: ["DSA", "System design", "Behavioral", "Java/Spring", "AWS"],
    status: "coming-soon",
  },
];
