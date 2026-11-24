import { absoluteUrl, siteConfig } from "@/lib/site";

export const ids = {
  person: absoluteUrl("/#person"),
  website: absoluteUrl("/#website"),
  profilePage: absoluteUrl("/#profilepage"),
  resumePage: absoluteUrl("/resume#webpage"),
} as const;

export const personSchema = {
  "@type": "Person",
  "@id": ids.person,
  name: siteConfig.name,
  url: absoluteUrl("/"),
  image: absoluteUrl(siteConfig.profileImage),
  jobTitle: siteConfig.jobTitle,
  email: `mailto:${siteConfig.email}`,
  worksFor: { "@type": "Organization", name: "Uvation India Pvt Ltd." },
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.locality,
    addressCountry: siteConfig.country,
  },
  knowsAbout: ["JavaScript", "React.js", "Next.js", "Redux", "Node.js", "OpenAI APIs"],
  sameAs: [...siteConfig.sameAs],
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": ids.website,
  url: absoluteUrl("/"),
  name: siteConfig.name,
  description: siteConfig.description,
  inLanguage: "en",
  publisher: { "@id": ids.person },
};

export const homeGraph = {
  "@context": "https://schema.org",
  "@graph": [
    personSchema,
    websiteSchema,
    {
      "@type": "ProfilePage",
      "@id": ids.profilePage,
      url: absoluteUrl("/"),
      name: siteConfig.title,
      description: siteConfig.description,
      inLanguage: "en",
      isPartOf: { "@id": ids.website },
      about: { "@id": ids.person },
      mainEntity: { "@id": ids.person },
      primaryImageOfPage: absoluteUrl(siteConfig.profileImage),
    },
  ],
};

export const resumeGraph = {
  "@context": "https://schema.org",
  "@graph": [
    personSchema,
    websiteSchema,
    {
      "@type": "WebPage",
      "@id": ids.resumePage,
      url: absoluteUrl("/resume"),
      name: "Resume | Aman Prakash",
      description: "View and download the resume of Aman Prakash, Software Engineer.",
      inLanguage: "en",
      isPartOf: { "@id": ids.website },
      about: { "@id": ids.person },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Resume", item: absoluteUrl("/resume") },
        ],
      },
    },
  ],
};
