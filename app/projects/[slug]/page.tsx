import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaGithub } from "react-icons/fa";
import { TbArrowLeft, TbArrowRight, TbArrowUpRight, TbBriefcase, TbExternalLink } from "react-icons/tb";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectCover from "@/components/projects/ProjectCover";
import ContactCTA from "@/components/sections/ContactCTA";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Button from "@/components/ui/Button";
import Reveal, { Stagger, StaggerItem } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { experiences } from "@/data/experience";
import { getAdjacentProjects, getProject, getRelatedProjects, projects } from "@/data/projects";
import { buildMetadata, homeCrumb, pageGraph } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { ids } from "@/lib/structured-data";
import { getProjectTechIcon } from "@/lib/tech-icons";
import { cn } from "@/lib/utils";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found", robots: { index: false } };

  return buildMetadata({
    title: project.title,
    description: `${project.description} Built with ${project.technologies.join(", ")}.`,
    path: `/projects/${project.slug}`,
    type: "article",
    keywords: project.technologies,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const path = `/projects/${project.slug}`;
  const crumbs = [homeCrumb, { name: "Projects", href: "/projects" }, { name: project.shortTitle, href: path }];
  const related = getRelatedProjects(project);
  const { previous, next } = getAdjacentProjects(project.slug);
  const role = experiences.find((job) => job.relatedProjects?.includes(project.slug));
  const usage = (tech: string) => projects.filter((other) => other.technologies.includes(tech)).length;

  const facts = [
    { label: "Domain", value: project.category },
    { label: "Highlights", value: `${project.highlights.length} core capabilities` },
    { label: "Stack", value: project.technologies.join(" · "), wide: true },
    ...(project.context ? [{ label: "Delivered at", value: project.context.company }] : []),
    ...(project.git ? [{ label: "Source", value: "Public on GitHub" }] : []),
  ];
  const oddCells = facts.reduce((cells, fact) => cells + ("wide" in fact ? 2 : 1), 0) % 2 === 1;

  return (
    <>
      <JsonLd
        data={pageGraph({
          type: "WebPage",
          path,
          name: `${project.title} | ${siteConfig.name}`,
          description: project.description,
          crumbs,
          extra: { mainEntity: { "@id": `${absoluteUrl(path)}#project` } },
          nodes: [
            {
              "@type": project.git ? "SoftwareSourceCode" : "CreativeWork",
              "@id": `${absoluteUrl(path)}#project`,
              name: project.title,
              description: project.description,
              genre: project.category,
              keywords: project.technologies.join(", "),
              creator: { "@id": ids.person },
              url: absoluteUrl(path),
              ...(project.git ? { codeRepository: project.git } : {}),
            },
          ],
        })}
      />

      <section className="relative overflow-hidden pt-[calc(var(--header-h)+3rem)]">
        <div className="absolute inset-0 bg-grid mask-radial opacity-40" aria-hidden="true" />
        <div className="absolute -top-32 right-1/4 h-96 w-96 rounded-full bg-emerald-500/15 blur-[120px]" aria-hidden="true" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="animate-enter">
            <Breadcrumbs items={crumbs} />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow animate-enter [animation-delay:60ms]">
                Case study {String(project.id).padStart(2, "0")} · {project.category}
              </p>
              <h1 className="mt-5 animate-enter font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white text-balance [animation-delay:120ms] sm:text-5xl lg:text-6xl">
                {project.title}
              </h1>
              <p className="mt-6 max-w-2xl animate-enter text-lg leading-relaxed text-fg-muted text-pretty [animation-delay:180ms]">
                {project.description}
              </p>
              <div className="mt-8 flex animate-enter flex-wrap gap-3 [animation-delay:240ms]">
                {project.git && (
                  <Button href={project.git}>
                    <FaGithub className="h-4 w-4" aria-hidden="true" />
                    View source
                  </Button>
                )}
                {project.live && (
                  <Button href={project.live} variant={project.git ? "secondary" : "primary"}>
                    <TbExternalLink className="h-4 w-4" aria-hidden="true" />
                    Live demo
                  </Button>
                )}
                <Button href="/projects" variant="secondary">
                  <TbArrowLeft className="h-4 w-4" aria-hidden="true" />
                  All projects
                </Button>
              </div>
            </div>

            <dl className="grid animate-enter grid-cols-2 gap-px overflow-hidden rounded-2xl border hairline bg-white/[0.06] [animation-delay:300ms]">
              {facts.map((fact, index) => (
                <div
                  key={fact.label}
                  className={cn(
                    "bg-ink-850/90 p-4",
                    ("wide" in fact || (oddCells && index === facts.length - 1)) && "col-span-2",
                  )}
                >
                  <dt className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-fg-subtle">{fact.label}</dt>
                  <dd className="mt-1.5 text-sm text-white">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="conic-frame mt-14 animate-enter rounded-[2rem] [animation-delay:360ms]">
            <div className="aspect-[16/8] overflow-hidden rounded-[2rem] bg-ink-850 sm:aspect-[16/7]">
              <ProjectCover project={project} idSuffix="hero" />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="capabilities-heading" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Overview</p>
            <h2
              id="capabilities-heading"
              className="mt-4 font-display text-3xl font-semibold tracking-tight text-white text-balance sm:text-4xl"
            >
              What it delivers
            </h2>
            <p className="mt-5 text-fg-muted">{project.description}</p>
          </Reveal>

          <Stagger as="ol" className="grid gap-4 sm:grid-cols-2">
            {project.highlights.map((highlight, index) => (
              <StaggerItem as="li" key={highlight} className="h-full">
                <div className="group flex h-full gap-4 rounded-2xl surface p-5 transition-[border-color,translate] duration-500 hover:-translate-y-0.5 hover:border-emerald-400/25">
                  <span className="font-mono text-xs text-emerald-300/80">{String(index + 1).padStart(2, "0")}</span>
                  <span className="font-display text-base font-medium text-white">{highlight}</span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {(project.problem || project.solution) && (
        <section aria-label="Problem and solution" className="mx-auto grid max-w-7xl gap-6 px-5 pb-24 sm:px-8 md:grid-cols-2">
          {project.problem && (
            <Reveal className="rounded-3xl surface p-8">
              <h2 className="eyebrow">The problem</h2>
              <p className="mt-4 text-lg leading-relaxed text-fg">{project.problem}</p>
            </Reveal>
          )}
          {project.solution && (
            <Reveal delay={0.08} className="rounded-3xl surface p-8">
              <h2 className="eyebrow">The solution</h2>
              <p className="mt-4 text-lg leading-relaxed text-fg">{project.solution}</p>
            </Reveal>
          )}
        </section>
      )}

      {project.architecture && project.architecture.length > 0 && (
        <section aria-labelledby="architecture-heading" className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
          <SectionHeading id="architecture-heading" eyebrow="Architecture" title="How it fits together" />
          <ol className="grid gap-4 md:grid-cols-3">
            {project.architecture.map((layer) => (
              <li key={layer} className="rounded-2xl surface p-5 text-fg">
                {layer}
              </li>
            ))}
          </ol>
        </section>
      )}

      {project.screenshots && project.screenshots.length > 0 && (
        <section aria-labelledby="screens-heading" className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
          <SectionHeading id="screens-heading" eyebrow="Screens" title="Inside the product" />
          <div className="grid gap-6 md:grid-cols-2">
            {project.screenshots.map((shot) => (
              <div key={shot.src} className="relative aspect-[16/10] overflow-hidden rounded-2xl surface">
                <Image src={shot.src} alt={shot.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="stack-heading" className="border-y hairline bg-ink-950/40 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading id="stack-heading" eyebrow="Technology" title="Built with" />
          <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.technologies.map((tech) => {
              const Icon = getProjectTechIcon(tech);
              const count = usage(tech);
              return (
                <StaggerItem as="li" key={tech}>
                  <div className="group flex items-center gap-4 rounded-2xl surface p-5 transition-[border-color,translate] duration-500 hover:-translate-y-0.5 hover:border-emerald-400/25">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300 transition-transform duration-500 group-hover:scale-110">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-display font-semibold text-white">{tech}</span>
                      <span className="block text-xs text-fg-subtle">
                        {count > 1 ? `Used in ${count} portfolio projects` : "Unique to this project"}
                      </span>
                    </span>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>

          {(project.context || role) && (
            <Reveal className="mt-10 flex flex-col gap-5 rounded-3xl border border-emerald-400/15 bg-emerald-400/[0.04] p-7 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex gap-4">
                <TbBriefcase className="mt-1 h-6 w-6 shrink-0 text-emerald-300" aria-hidden="true" />
                <div>
                  <p className="font-display text-lg font-semibold text-white">
                    {project.context?.company ?? role?.company}
                    {role && <span className="font-normal text-fg-muted"> · {role.role}</span>}
                  </p>
                  {project.context && <p className="mt-1 text-sm text-fg-muted">{project.context.role}</p>}
                </div>
              </div>
              {role && (
                <Link
                  href={`/experience#${role.slug}`}
                  className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-emerald-300 hover:text-white"
                >
                  View the role <TbArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </Reveal>
          )}
        </div>
      </section>

      <nav aria-label="More case studies" className="mx-auto grid max-w-7xl gap-4 px-5 pt-24 sm:grid-cols-2 sm:px-8">
        {[
          { label: "Previous", project: previous, Icon: TbArrowLeft },
          { label: "Next", project: next, Icon: TbArrowRight },
        ].map(({ label, project: target, Icon }) =>
          target ? (
            <Link
              key={label}
              href={`/projects/${target.slug}`}
              className={`group flex items-center gap-4 rounded-2xl surface p-6 transition-[border-color] duration-300 hover:border-emerald-400/30 ${
                label === "Next" ? "sm:flex-row-reverse sm:text-right" : ""
              }`}
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 text-fg-muted transition-colors group-hover:border-emerald-400/50 group-hover:text-emerald-300">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-mono text-[0.68rem] uppercase tracking-[0.18em] text-fg-subtle">{label}</span>
                <span className="mt-1 block font-display font-semibold text-white">{target.shortTitle}</span>
              </span>
            </Link>
          ) : null,
        )}
      </nav>

      <section aria-labelledby="related-heading" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading
          id="related-heading"
          eyebrow="Keep exploring"
          title="Related projects"
          action={{ label: "All projects", href: "/projects" }}
        />
        <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <StaggerItem key={item.slug} className="h-full">
              <ProjectCard project={item} idSuffix="related" />
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <ContactCTA />
    </>
  );
}
