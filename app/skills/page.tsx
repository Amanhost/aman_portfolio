import Link from "next/link";
import SkillsNav from "@/components/skills/SkillsNav";
import ContactCTA from "@/components/sections/ContactCTA";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/ui/PageHero";
import Reveal, { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { projects } from "@/data/projects";
import { techCategories } from "@/data/skills";
import { buildMetadata, homeCrumb, pageGraph } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { getTechIcon } from "@/lib/tech-icons";
import type { TechItem } from "@/types";

const totalSkills = techCategories.reduce((sum, category) => sum + category.items.length, 0);

const description = `The ${totalSkills} technologies Aman Prakash works with: React, Next.js, Node.js, OpenAI APIs, SQL Server, Docker, Kubernetes, Azure DevOps and more, mapped to real projects.`;

export const metadata = buildMetadata({ title: "Skills", description, path: "/skills" });

const crumbs = [homeCrumb, { name: "Skills", href: "/skills" }];

const projectsUsing = (item: TechItem) =>
  item.aliases ? projects.filter((project) => project.technologies.some((tech) => item.aliases?.includes(tech))) : [];

export default function SkillsPage() {
  return (
    <>
      <JsonLd
        data={pageGraph({
          type: "WebPage",
          path: "/skills",
          name: `Skills | ${siteConfig.name}`,
          description,
          crumbs,
          extra: {
            about: {
              "@type": "DefinedTermSet",
              name: "Technical skills",
              hasDefinedTerm: techCategories.flatMap((category) =>
                category.items.map((item) => ({ "@type": "DefinedTerm", name: item.name, inDefinedTermSet: category.title })),
              ),
            },
          },
        })}
      />

      <PageHero
        art="skills"
        crumbs={crumbs}
        eyebrow="Skills"
        title={
          <>
            A map of the <span className="gradient-text">tools I trust</span>
          </>
        }
        description={`${totalSkills} technologies across ${techCategories.length} disciplines. No made-up percentages: where a skill shipped in a portfolio project, you'll see exactly where.`}
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[15rem_1fr] lg:gap-16">
        <aside className="sticky top-[calc(var(--header-h)+0.75rem)] z-20 -mx-2 self-start rounded-2xl border border-white/[0.07] bg-ink-900/80 p-2 backdrop-blur-xl lg:mx-0">
          <SkillsNav
            items={techCategories.map((category) => ({
              id: category.id,
              title: category.title,
              count: category.items.length,
            }))}
          />
        </aside>

        <div className="space-y-24">
          {techCategories.map((category, index) => (
            <section key={category.id} id={category.id} aria-labelledby={`${category.id}-heading`} className="scroll-mt-32">
              <Reveal>
                <p className="eyebrow flex items-center gap-3">
                  <span className="text-fg-subtle">{String(index + 1).padStart(2, "0")}</span>
                  <span className="h-px w-8 bg-emerald-400/60" aria-hidden="true" />
                  {category.items.length} skills
                </p>
                <h2
                  id={`${category.id}-heading`}
                  className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
                >
                  {category.title}
                </h2>
                <p className="mt-3 max-w-xl text-fg-muted">{category.summary}</p>
              </Reveal>

              <Stagger as="ul" className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-3" stagger={0.05}>
                {category.items.map((item) => {
                  const Icon = getTechIcon(item.icon);
                  const used = projectsUsing(item);
                  return (
                    <StaggerItem as="li" key={item.name} className="h-full">
                      <div className="group relative flex h-full items-center gap-4 overflow-hidden rounded-2xl surface p-5 transition-[border-color,translate] duration-500 hover:-translate-y-0.5 hover:border-emerald-400/25">
                        <span
                          className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-emerald-400/0 blur-2xl transition-colors duration-500 group-hover:bg-emerald-400/20"
                          aria-hidden="true"
                        />
                        <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.07] bg-ink-800">
                          <span
                            className="absolute inset-0 rounded-xl border border-dashed border-emerald-400/0 transition-colors duration-500 group-hover:animate-spin-slow group-hover:border-emerald-400/40"
                            aria-hidden="true"
                          />
                          <Icon
                            className="h-6 w-6 text-fg-muted transition-[color,transform] duration-500 group-hover:scale-110 group-hover:text-emerald-300"
                            aria-hidden="true"
                          />
                        </span>
                        <div className="relative min-w-0">
                          <h3 className="font-display font-semibold leading-snug text-white">{item.name}</h3>
                          {used.length > 3 ? (
                            <p className="mt-1.5 text-xs text-fg-subtle">
                              Used in{" "}
                              <Link href="/projects" className="text-emerald-300/90 hover:text-white">
                                {used.length} portfolio projects
                              </Link>
                            </p>
                          ) : used.length > 0 ? (
                            <p className="mt-1.5 text-xs text-fg-subtle">
                              Used in{" "}
                              {used.map((project, i) => (
                                <span key={project.slug}>
                                  {i > 0 && ", "}
                                  <Link href={`/projects/${project.slug}`} className="text-emerald-300/90 hover:text-white">
                                    {project.shortTitle}
                                  </Link>
                                </span>
                              ))}
                            </p>
                          ) : null}
                        </div>
                      </div>
                    </StaggerItem>
                  );
                })}
              </Stagger>
            </section>
          ))}
        </div>
      </div>

      <ContactCTA
        title="Need these skills on your team?"
        description="I'm open to roles and projects where frontend craft, AI features and cloud platforms meet."
      />
    </>
  );
}
