export interface NavLink {
  label: string;
  /** In-page anchor on the homepage, e.g. `#tech_stack`. */
  href?: string;
  /** Route handled by the Next.js router, e.g. `/resume`. */
  to?: string;
  isActive?: boolean;
}

export type SocialName = "WhatsApp" | "Instagram" | "GitHub" | "LinkedIn";

export interface SocialLink {
  name: SocialName;
  href: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  git: string | null;
  category?: string;
}

export interface Skill {
  name: string;
  proficiency: number;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface SkillOverview {
  title: string;
  skills: string[];
}

export interface ProficiencyStat {
  label: string;
  value: string;
}

export interface Experience {
  time: string;
  role: string;
  company: string;
  details: string[];
}

export interface Testimonial {
  name: string;
  role: string;
  feedback: string;
  rating: number;
}
