import ProjectExplorer from "@/components/projects/ProjectExplorer";
import ContactCTA from "@/components/sections/ContactCTA";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/ui/PageHero";
import { projectCategories, projects } from "@/data/projects";
import { buildMetadata, homeCrumb, pageGraph } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";

const description =
  "Case studies from Aman Prakash: loan management, document verification, real-time chat, CRM, cloud service, IAM, contract signing and payment platforms.";

export const metadata = buildMetadata({ title: "Projects", description, path: "/projects" });

const crumbs = [homeCrumb, { name: "Projects", href: "/projects" }];

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={pageGraph({
          type: "CollectionPage",
          path: "/projects",
          name: `Projects | ${siteConfig.name}`,
          description,
          crumbs,
          extra: {
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: projects.length,
              itemListElement: projects.map((project, index) => ({
                "@type": "ListItem",
                position: index + 1,
                url: absoluteUrl(`/projects/${project.slug}`),
                name: project.title,
              })),
            },
          },
        })}
      />

      <PageHero
        art="projects"
        crumbs={crumbs}
        eyebrow="Projects"
        title={
          <>
            Systems I&apos;ve <span className="gradient-text">designed &amp; shipped</span>
          </>
        }
        description={`${projects.length} projects across ${projectCategories.length} domains, from NBFC lending and compliance to real-time messaging and cloud platforms. Filter by domain or search by technology.`}
      />

      <section aria-label="Project explorer" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <ProjectExplorer />
      </section>

      <ContactCTA
        title="Have a system that needs building?"
        description="From lending workflows to cloud platforms, I enjoy turning complex requirements into reliable products."
      />
    </>
  );
}
