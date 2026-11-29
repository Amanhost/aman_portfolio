import type { NavItem, SocialLink } from "@/types";

export const socialLinks: SocialLink[] = [
  { name: "GitHub", href: "https://github.com/Amanhost" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/im-aman-prakash" },
  { name: "Instagram", href: "https://www.instagram.com/prakash_aman_007" },
  { name: "WhatsApp", href: "https://wa.me/918739071486" },
];

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Experience", href: "/experience" },
  { label: "Resume", href: "/resume" },
];

export const contactNav: NavItem = { label: "Contact", href: "/contact" };
