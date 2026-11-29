import { TbDownload } from "react-icons/tb";
import ExperienceTimeline from "@/components/experience/ExperienceTimeline";
import ContactCTA from "@/components/sections/ContactCTA";
import JsonLd from "@/components/seo/JsonLd";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import { experiences, yearsOfExperience } from "@/data/experience";
import { projects } from "@/data/projects";
import { buildMetadata, homeCrumb, pageGraph } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { ids } from "@/lib/structured-data";

const description = `${yearsOfExperience()}+ years of professional experience: Software Engineer at Uvation, Associate Software Engineer at SYNORIQ R&D and Software Developer Intern at SOFTPRO India.`;

export const metadata = buildMetadata({ title: "Experience", description, path: "/experience", type: "profile" });

const crumbs = [homeCrumb, { name: "Experience", href: "/experience" }];

const projectNames = Object.fromEntries(projects.map((project) => [project.slug, project.shortTitle]));

const toIsoMonth = (value: string) => `${value}-01`;

export default function ExperiencePage() {
  return (
    <>
      <JsonLd
        data={pageGraph({
          type: "ProfilePage",
          path: "/experience",
          name: `Experience | ${siteConfig.name}`,
          description,
          crumbs,
          extra: { mainEntity: { "@id": ids.person } },
          nodes: experiences.map((job) => ({
            "@type": "EmployeeRole",
            roleName: job.role,
            startDate: toIsoMonth(job.start),
            ...(job.end ? { endDate: toIsoMonth(job.end) } : {}),
            worksFor: { "@type": "Organization", name: job.company, address: job.location },
            member: { "@id": ids.person },
          })),
        })}
      />

      <PageHero
        art="experience"
        crumbs={crumbs}
        eyebrow="Experience"
        title={
          <>
            {yearsOfExperience()}+ years, <span className="gradient-text">three teams</span>, one craft
          </>
        }
        description="From building responsive interfaces as an intern to owning an enterprise service platform: the roles, responsibilities and results along the way."
      >
        <Button href={siteConfig.resumePdf} download="Aman-Prakash-Resume.pdf" variant="secondary">
          <TbDownload className="h-4 w-4 text-emerald-300" aria-hidden="true" />
          Download résumé
        </Button>
      </PageHero>

      <section aria-label="Career timeline" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <ExperienceTimeline items={experiences} projectNames={projectNames} />
      </section>

      <ContactCTA />
    </>
  );
}
