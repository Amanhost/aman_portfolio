import type { Metadata } from "next";
import type { Crumb } from "@/components/ui/Breadcrumbs";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { ids, personSchema, websiteSchema } from "@/lib/structured-data";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  type?: "website" | "profile" | "article";
  keywords?: string[];
}

/**
 * Title, description, canonical, Open Graph and Twitter tags for a route.
 * Social images come from each route's `opengraph-image` / `twitter-image` file.
 */
export function buildMetadata({ title, description, path, type = "website", keywords }: PageMetadataInput): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;
  return {
    title,
    description,
    keywords: keywords ? [...siteConfig.keywords, ...keywords] : undefined,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "en_IN",
      url: path,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export const homeCrumb: Crumb = { name: "Home", href: "/" };

export const breadcrumbSchema = (crumbs: Crumb[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((crumb, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: crumb.name,
    item: absoluteUrl(crumb.href),
  })),
});

interface PageGraphInput {
  type: string;
  path: string;
  name: string;
  description: string;
  crumbs: Crumb[];
  extra?: Record<string, unknown>;
  nodes?: Record<string, unknown>[];
}

/** JSON-LD graph for an inner page: the person, the site, and the page with its breadcrumb trail. */
export function pageGraph({ type, path, name, description, crumbs, extra, nodes = [] }: PageGraphInput) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      personSchema,
      websiteSchema,
      {
        "@type": type,
        "@id": `${absoluteUrl(path)}#webpage`,
        url: absoluteUrl(path),
        name,
        description,
        inLanguage: "en",
        isPartOf: { "@id": ids.website },
        about: { "@id": ids.person },
        breadcrumb: breadcrumbSchema(crumbs),
        ...extra,
      },
      ...nodes,
    ],
  };
}
