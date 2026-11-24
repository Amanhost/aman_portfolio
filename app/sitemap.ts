import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      changeFrequency: "monthly",
      priority: 1,
      images: [absoluteUrl("/images/aman-prakash-profile.png")],
    },
    {
      url: absoluteUrl("/resume"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
