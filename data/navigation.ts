import type { NavLink, SocialLink } from "@/types";

export const socialLinks: SocialLink[] = [
  {
    name: "WhatsApp",
    href: "https://wa.me/918739071486",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/prakash_aman_007",
  },
  {
    name: "GitHub",
    href: "https://github.com/Amanhost",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/im-aman-prakash",
  },
];

export const navLinks: NavLink[] = [
  { href: "#tech_stack", label: "Tech Stack" },
  { href: "#featured_projects", label: "Projects" },
  { href: "#about_journey", label: "About" },
  { href: "#work_experience", label: "Experience" },
  { href: "#blog_insights", label: "Blog" },
  { to: "/resume", label: "Resume" },
  { href: "#contact_connect", label: "Contact", isActive: true },
];
