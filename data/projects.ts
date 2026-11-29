import type { Project, ProjectCategory } from "@/types";

export const projects: Project[] = [
  {
    id: 1,
    slug: "loan-origination-management-system",
    title: "Loan Origination & Management System (LOS/LMS)",
    shortTitle: "Loan Management System",
    description:
      "Enterprise-grade system for NBFCs covering customer onboarding, loan processing, approvals, repayments, and reporting with secure RBAC.",
    technologies: ["React", "Redux", "Node.js", "PostgreSQL"],
    category: "Enterprise",
    highlights: ["Customer onboarding", "Loan processing", "Approvals", "Repayments", "Reporting", "Secure RBAC"],
    git: null,
    featured: true,
  },
  {
    id: 2,
    slug: "nbfc-document-scan-verification",
    title: "NBFC Document Scan & Verification",
    shortTitle: "Document Verification",
    description:
      "Secure document scanning platform with OCR extraction, validation workflows, and compliance-ready audit trails.",
    technologies: ["React", "OCR", "REST API"],
    category: "Enterprise",
    highlights: ["Secure document scanning", "OCR extraction", "Validation workflows", "Compliance-ready audit trails"],
    git: null,
    featured: true,
  },
  {
    id: 3,
    slug: "real-time-chat-application",
    title: "Real-Time Chat Application",
    shortTitle: "Real-Time Chat",
    description:
      "Scalable chat app with authentication, live presence, read receipts, and socket-based real-time messaging.",
    technologies: ["React", "Socket.io", "Zustand"],
    category: "Full Stack",
    highlights: ["Authentication", "Live presence", "Read receipts", "Socket-based real-time messaging"],
    git: "https://github.com/Amanhost/fullstack-chat-app",
    featured: true,
  },
  {
    id: 4,
    slug: "crm-platform",
    title: "CRM Platform",
    shortTitle: "CRM Platform",
    description:
      "CRM system to manage leads, customers, follow-ups, and analytics through interactive dashboards.",
    technologies: ["React", "Redux", "Material UI"],
    category: "Enterprise",
    highlights: ["Lead management", "Customer management", "Follow-ups", "Analytics through interactive dashboards"],
    git: null,
  },
  {
    id: 5,
    slug: "uvation-service-platform",
    title: "USP – Uvation Service Platform",
    shortTitle: "Uvation Service Platform",
    description:
      "Unified platform offering AI Foundry, Cloud, and Datacenter services with centralized monitoring.",
    technologies: ["React", "Cloud", "Microservices"],
    category: "Cloud",
    highlights: ["AI Foundry services", "Cloud services", "Datacenter services", "Centralized monitoring"],
    git: null,
    featured: true,
    context: {
      company: "Uvation India Pvt Ltd.",
      role: "Leading the USP project with full ownership of the Uvation Service Platform",
    },
  },
  {
    id: 6,
    slug: "iam-access-control-rbac",
    title: "IAM Access Control (RBAC)",
    shortTitle: "IAM Access Control",
    description:
      "Identity & Access Management solution implementing secure role-based access across applications.",
    technologies: ["React", "JWT", "RBAC"],
    category: "Security",
    highlights: ["Identity & Access Management", "Secure role-based access", "Access across applications"],
    git: null,
  },
  {
    id: 7,
    slug: "contract-signing-platform",
    title: "Contract Signing Platform",
    shortTitle: "Contract Signing",
    description:
      "Digital contract signing system with secure workflows, audit logs, and DocuSign integration.",
    technologies: ["React", "DocuSign API"],
    category: "Enterprise",
    highlights: ["Digital contract signing", "Secure workflows", "Audit logs", "DocuSign integration"],
    git: null,
  },
  {
    id: 8,
    slug: "payment-flow-integration",
    title: "Payment Flow Integration",
    shortTitle: "Payment Integration",
    description:
      "End-to-end payment flow supporting PO, ACH, and Stripe with secure checkout and reconciliation.",
    technologies: ["Stripe", "ACH", "React"],
    category: "Fintech",
    highlights: ["PO payments", "ACH payments", "Stripe payments", "Secure checkout", "Reconciliation"],
    git: null,
  },
];

export const projectCategories: ProjectCategory[] = ["Enterprise", "Full Stack", "Cloud", "Security", "Fintech"];

export const featuredProjects = projects.filter((project) => project.featured);

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

/** Same category first, then projects sharing the most technologies. */
export function getRelatedProjects(project: Project, limit = 3): Project[] {
  const score = (other: Project) =>
    (other.category === project.category ? 10 : 0) +
    other.technologies.filter((tech) => project.technologies.includes(tech)).length;

  return projects
    .filter((other) => other.slug !== project.slug)
    .map((other) => ({ other, score: score(other) }))
    .sort((a, b) => b.score - a.score || a.other.id - b.other.id)
    .slice(0, limit)
    .map(({ other }) => other);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  const total = projects.length;
  return {
    previous: projects[(index - 1 + total) % total],
    next: projects[(index + 1) % total],
  };
}
