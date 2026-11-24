import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: 1,
    title: "Loan Origination & Management System (LOS/LMS)",
    description:
      "Enterprise-grade system for NBFCs covering customer onboarding, loan processing, approvals, repayments, and reporting with secure RBAC.",
    image:
      "https://placehold.co/800x400/111827/ffffff?text=Loan+Management+System",
    technologies: ["React", "Redux", "Node.js", "PostgreSQL"],
    git: null,
    category: "Enterprise",
  },
  {
    id: 2,
    title: "NBFC Document Scan & Verification",
    description:
      "Secure document scanning platform with OCR extraction, validation workflows, and compliance-ready audit trails.",
    image:
      "https://placehold.co/800x400/111827/ffffff?text=Document+Verification",
    technologies: ["React", "OCR", "REST API"],
    git: null,
    category: "Enterprise",
  },
  {
    id: 3,
    title: "Real-Time Chat Application",
    description:
      "Scalable chat app with authentication, live presence, read receipts, and socket-based real-time messaging.",
    image: "https://placehold.co/800x400/111827/ffffff?text=Real-Time+Chat",
    technologies: ["React", "Socket.io", "Zustand"],
    git: "https://github.com/Amanhost/fullstack-chat-app",
    category: "Full Stack",
  },
  {
    id: 4,
    title: "CRM Platform",
    description:
      "CRM system to manage leads, customers, follow-ups, and analytics through interactive dashboards.",
    image: "https://placehold.co/800x400/111827/ffffff?text=CRM+Platform",
    technologies: ["React", "Redux", "Material UI"],
    git: null,
    category: "Enterprise",
  },
  {
    id: 5,
    title: "USP – Uvation Service Platform",
    description:
      "Unified platform offering AI Foundry, Cloud, and Datacenter services with centralized monitoring.",
    image: "https://placehold.co/800x400/111827/ffffff?text=Service+Platform",
    technologies: ["React", "Cloud", "Microservices"],
    git: null,
    category: "Cloud",
  },
  {
    id: 6,
    title: "IAM Access Control (RBAC)",
    description:
      "Identity & Access Management solution implementing secure role-based access across applications.",
    image: "https://placehold.co/800x400/111827/ffffff?text=IAM+RBAC",
    technologies: ["React", "JWT", "RBAC"],
    git: null,
    category: "Security",
  },
  {
    id: 7,
    title: "Contract Signing Platform",
    description:
      "Digital contract signing system with secure workflows, audit logs, and DocuSign integration.",
    image: "https://placehold.co/800x400/111827/ffffff?text=Contract+Signing",
    technologies: ["React", "DocuSign API"],
    git: null,
    category: "Enterprise",
  },
  {
    id: 8,
    title: "Payment Flow Integration",
    description:
      "End-to-end payment flow supporting PO, ACH, and Stripe with secure checkout and reconciliation.",
    image:
      "https://placehold.co/800x400/111827/ffffff?text=Payment+Integration",
    technologies: ["Stripe", "ACH", "React"],
    git: null,
    category: "Fintech",
  },
];
