import type { TechCategory } from "@/types";

/**
 * Every technology listed in the portfolio, grouped for the skills page.
 * Aliases map to the names used in project data so the page can show where each one was applied.
 */
export const techCategories: TechCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    summary: "Interfaces, state and design systems for responsive, production web apps.",
    items: [
      { name: "JavaScript (ES6+)", icon: "javascript" },
      { name: "React.js", icon: "react", aliases: ["React"] },
      { name: "Redux", icon: "redux", aliases: ["Redux"] },
      { name: "HTML5", icon: "html" },
      { name: "CSS3", icon: "css" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "SASS", icon: "sass" },
      { name: "Styled Components", icon: "styled" },
      { name: "MUI Core", icon: "mui", aliases: ["Material UI"] },
      { name: "Carbon Design System", icon: "carbon" },
      { name: "Context API", icon: "react" },
      { name: "React Query", icon: "reactquery" },
    ],
  },
  {
    id: "frameworks",
    title: "Frameworks",
    summary: "Application frameworks across the client and the server.",
    items: [
      { name: "Next.js", icon: "next" },
      { name: "Vue.js", icon: "vue" },
      { name: "Express.js", icon: "express" },
      { name: "NestJS", icon: "nest" },
      { name: "Django", icon: "django" },
      { name: "Flask", icon: "flask" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    summary: "Runtimes, languages and API styles behind the products.",
    items: [
      { name: "Node.js", icon: "node", aliases: ["Node.js"] },
      { name: "Python", icon: "python" },
      { name: "Java", icon: "java" },
      { name: "RESTful APIs", icon: "rest", aliases: ["REST API"] },
      { name: "GraphQL", icon: "graphql" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    summary: "Relational and NoSQL stores, plus caching.",
    items: [
      { name: "Microsoft SQL Server", icon: "mssql" },
      { name: "PostgreSQL", icon: "postgres", aliases: ["PostgreSQL"] },
      { name: "SQL", icon: "sql" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Redis", icon: "redis" },
    ],
  },
  {
    id: "ai",
    title: "AI & Intelligence",
    summary: "LLM-powered features, from prompt design to cost control.",
    items: [
      { name: "OpenAI APIs (GPT-4 / GPT-4o)", icon: "openai" },
      { name: "Function Calling", icon: "function" },
      { name: "Prompt Engineering & System Design", icon: "prompt" },
      { name: "Token Management & Cost Optimization", icon: "tokens" },
      { name: "Cursor AI – AI-assisted Development", icon: "cursor" },
    ],
  },
  {
    id: "performance",
    title: "Performance",
    summary: "Rendering strategies and runtime optimisation techniques.",
    items: [
      { name: "Server Components (Next 13+)", icon: "server" },
      { name: "SSR / SSG / ISR", icon: "render" },
      { name: "memo, useCallback, virtualization", icon: "perf" },
    ],
  },
  {
    id: "tools",
    title: "Development Tools",
    summary: "Version control, API tooling and code quality.",
    items: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "GitLab", icon: "gitlab" },
      { name: "Postman", icon: "postman" },
      { name: "SonarQube (Code Quality)", icon: "sonar" },
      { name: "Jenkins", icon: "jenkins" },
    ],
  },
  {
    id: "platforms",
    title: "Platforms & DevOps",
    summary: "Cloud providers, containers, delivery pipelines and enterprise platforms.",
    items: [
      { name: "Docker & Dockerfile", icon: "docker" },
      { name: "Kubernetes", icon: "kubernetes" },
      { name: "AWS", icon: "aws" },
      { name: "Google Cloud", icon: "gcp" },
      { name: "Azure", icon: "azure" },
      { name: "Azure DevOps", icon: "azuredevops" },
      { name: "CI/CD Pipelines", icon: "cicd" },
      { name: "GitHub Actions", icon: "actions" },
      { name: "Salesforce", icon: "salesforce" },
      { name: "Veeam", icon: "veeam" },
    ],
  },
];

/** The stack shown in the homepage marquee. */
export const coreStack = [
  { name: "JavaScript", icon: "javascript" },
  { name: "React", icon: "react" },
  { name: "Next.js", icon: "next" },
  { name: "Redux", icon: "redux" },
  { name: "Node.js", icon: "node" },
  { name: "Tailwind CSS", icon: "tailwind" },
  { name: "OpenAI APIs", icon: "openai" },
  { name: "Docker", icon: "docker" },
  { name: "Azure DevOps", icon: "azuredevops" },
  { name: "SQL Server", icon: "mssql" },
  { name: "Vue.js", icon: "vue" },
  { name: "Veeam", icon: "veeam" },
  { name: "Salesforce", icon: "salesforce" },
  { name: "Java", icon: "java" },
];

/** Categories highlighted on the homepage preview. */
export const skillPreviewIds = ["frontend", "ai", "backend", "platforms"];
