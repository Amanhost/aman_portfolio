import ProjectCard from "@/components/projects/ProjectCard";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { featuredProjects } from "@/data/projects";

const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export default function FeaturedWork() {
  return (
    <section aria-labelledby="featured-heading" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        id="featured-heading"
        index="01"
        eyebrow="Selected work"
        title={
          <>
            Products built for <span className="gradient-text">real operations</span>
          </>
        }
        description="Lending platforms, verification pipelines, real-time messaging and a unified cloud service platform: a few of the systems I've designed and shipped."
        action={{ label: "All projects", href: "/projects" }}
      />

      <Stagger className="grid gap-6 lg:grid-cols-12">
        {featuredProjects.map((project, index) => (
          <StaggerItem key={project.slug} className={spans[index % spans.length]}>
            <ProjectCard project={project} size={index % 3 === 0 ? "large" : "default"} idSuffix="featured" />
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
