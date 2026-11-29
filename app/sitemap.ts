import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { absoluteUrl, siteConfig } from "@/lib/site";

const pages: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/projects", priority: 0.9 },
  { path: "/about", priority: 0.8 },
  { path: "/experience", priority: 0.8 },
  { path: "/skills", priority: 0.7 },
  { path: "/resume", priority: 0.8 },
  { path: "/contact", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map(({ path, priority }) => ({
      url: absoluteUrl(path),
      changeFrequency: "monthly" as const,
      priority,
      ...(path === "/" ? { images: [absoluteUrl(siteConfig.profileImage)] } : {}),
    })),
    ...projects.map((project) => ({
      url: absoluteUrl(`/projects/${project.slug}`),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
