import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { TbArrowUpRight } from "react-icons/tb";
import ProjectCover from "@/components/projects/ProjectCover";
import TechBadge from "@/components/ui/TechBadge";
import { getProjectTechIcon } from "@/lib/tech-icons";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  size?: "default" | "large";
  headingLevel?: "h2" | "h3";
  idSuffix?: string;
  className?: string;
}

/** Project card; the whole surface links to the case study, with GitHub as a separate action. */
export default function ProjectCard({
  project,
  size = "default",
  headingLevel: Heading = "h3",
  idSuffix,
  className,
}: ProjectCardProps) {
  const large = size === "large";

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl surface transition-[border-color,box-shadow,translate] duration-500",
        "hover:-translate-y-1 hover:border-emerald-400/30 hover:shadow-[0_30px_80px_-40px_rgba(16,185,129,0.55)]",
        className,
      )}
    >
      <div className={cn("relative overflow-hidden", large ? "aspect-[16/9]" : "aspect-[16/10]")}>
        <ProjectCover
          project={project}
          idSuffix={idSuffix}
          className="transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-ink-950/70 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-emerald-300 backdrop-blur-md">
          {project.category}
        </span>
      </div>

      <div className={cn("flex flex-1 flex-col", large ? "p-7 sm:p-8" : "p-6")}>
        <Heading
          className={cn(
            "font-display font-semibold tracking-tight text-white text-balance",
            large ? "text-2xl sm:text-3xl" : "text-xl",
          )}
        >
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0 after:rounded-3xl after:content-[''] focus-visible:outline-none"
          >
            {project.title}
          </Link>
        </Heading>
        <p className={cn("mt-3 leading-relaxed text-fg-muted", large ? "text-base" : "text-sm")}>
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
          {project.technologies.map((tech) => (
            <li key={tech}>
              <TechBadge name={tech} Icon={getProjectTechIcon(tech)} />
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-4 pt-7">
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-300">
            Read case study
            <TbArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
          {project.git && (
            <a
              href={project.git}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-fg-muted transition-colors hover:border-emerald-400/50 hover:text-white"
              aria-label={`${project.title} source code on GitHub`}
            >
              <FaGithub className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <span
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 ring-1 ring-emerald-400/40 transition-opacity duration-500 group-has-[a:focus-visible]:opacity-100"
        aria-hidden="true"
      />
    </article>
  );
}
