export type SocialName = "WhatsApp" | "Instagram" | "GitHub" | "LinkedIn";

export interface SocialLink {
  name: SocialName;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export type ProjectCategory = "Enterprise" | "Full Stack" | "Cloud" | "Security" | "Fintech";

export interface ProjectContext {
  company: string;
  role: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  /** Short name used on covers and compact cards. */
  shortTitle: string;
  description: string;
  technologies: string[];
  category: ProjectCategory;
  /** Capabilities taken verbatim from the project description. */
  highlights: string[];
  git: string | null;
  live?: string | null;
  featured?: boolean;
  /** Where the project was delivered, when the experience history states it. */
  context?: ProjectContext;
  /** Optional case-study sections; rendered only when provided. */
  problem?: string;
  solution?: string;
  architecture?: string[];
  screenshots?: { src: string; alt: string }[];
}

export interface Experience {
  slug: string;
  role: string;
  company: string;
  location: string;
  start: string;
  end: string | null;
  /** Display period, e.g. "01/2024 – Present". */
  time: string;
  /** The standout outcome, quoted from the details list. */
  highlight: string;
  details: string[];
  technologies: string[];
  relatedProjects?: string[];
}

export interface Testimonial {
  name: string;
  role: string;
  feedback: string;
  rating: number;
}

export interface TechItem {
  name: string;
  /** Key into the icon registry in `lib/tech-icons`. */
  icon: string;
  /** Names used in project data that refer to the same technology. */
  aliases?: string[];
}

export interface TechCategory {
  id: string;
  title: string;
  summary: string;
  items: TechItem[];
}

export interface BlogPost {
  tag: string;
  readTime: string;
  title: string;
  description: string;
  link: string;
}
