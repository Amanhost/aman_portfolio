"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { TbArrowUpRight, TbMapPin, TbTrophy } from "react-icons/tb";
import TechBadge from "@/components/ui/TechBadge";
import type { Experience } from "@/types";

interface ExperienceTimelineProps {
  items: Experience[];
  projectNames: Record<string, string>;
}

const EASE = [0.16, 1, 0.3, 1] as const;

const monogram = (company: string) =>
  company
    .split(/\s+/)
    .filter((word) => /^[A-Za-z]/.test(word))
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

/** Vertical career timeline; the rail fills as the reader scrolls through it. */
export default function ExperienceTimeline({ items, projectNames }: ExperienceTimelineProps) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  return (
    <ol ref={ref} className="relative">
      <span className="absolute bottom-0 left-[19px] top-0 w-px bg-white/[0.07] lg:left-[calc(16rem+19px)]" aria-hidden="true" />
      <motion.span
        className="absolute bottom-0 left-[19px] top-0 w-px origin-top bg-linear-to-b from-emerald-400 via-teal-400 to-cyan-400 shadow-[0_0_12px_rgba(52,211,153,0.7)] lg:left-[calc(16rem+19px)]"
        style={{ scaleY: progress }}
        aria-hidden="true"
      />

      {items.map((job, index) => {
        const achievements = job.details.filter((detail) => detail === job.highlight);
        const responsibilities = job.details.filter((detail) => detail !== job.highlight);
        const current = job.end === null;

        return (
          <li key={job.slug} id={job.slug} className="relative scroll-mt-32 pb-16 last:pb-0 lg:grid lg:grid-cols-[16rem_1fr]">
            <motion.div
              className="mb-6 pl-14 lg:sticky lg:top-32 lg:mb-0 lg:self-start lg:pl-0 lg:pr-10 lg:text-right"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <p className="font-mono text-xs uppercase tracking-wider text-emerald-300/90">{job.time}</p>
              <p className="mt-2 text-sm text-fg-muted">{job.company}</p>
              <p className="mt-1 inline-flex items-center gap-1 text-xs text-fg-subtle">
                <TbMapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {job.location}
              </p>
            </motion.div>

            <motion.span
              className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-emerald-400/40 bg-ink-900 font-display text-[0.7rem] font-bold text-emerald-200 lg:left-[16rem]"
              initial={{ scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 0.5, ease: EASE }}
              aria-hidden="true"
            >
              {current && <span className="absolute inset-0 animate-ping rounded-full border border-emerald-400/50" />}
              {monogram(job.company)}
            </motion.span>

            <motion.article
              className="ml-14 rounded-3xl surface p-6 transition-colors duration-500 hover:border-emerald-400/20 sm:p-8 lg:ml-16"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 0.8, delay: 0.05, ease: EASE }}
            >
              <header className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">{job.role}</h2>
                  <p className="mt-1 text-fg-muted">{job.company}</p>
                </div>
                {current ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    Current role
                  </span>
                ) : (
                  <span className="font-mono text-xs text-fg-subtle">{String(items.length - index).padStart(2, "0")}</span>
                )}
              </header>

              {achievements.length > 0 && (
                <div className="mt-6 flex gap-3 rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.05] p-4">
                  <TbTrophy className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" aria-hidden="true" />
                  <div>
                    <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-emerald-300/90">Key achievement</h3>
                    <p className="mt-1 text-fg">{job.highlight}</p>
                  </div>
                </div>
              )}

              {responsibilities.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-fg-subtle">
                    Responsibilities &amp; contributions
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {responsibilities.map((detail) => (
                      <li key={detail} className="flex gap-3 text-fg-muted">
                        <span className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-emerald-400/70" aria-hidden="true" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t hairline pt-5">
                <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                  {job.technologies.map((tech) => (
                    <li key={tech}>
                      <TechBadge name={tech} />
                    </li>
                  ))}
                </ul>
                {job.relatedProjects?.map((slug) => (
                  <Link
                    key={slug}
                    href={`/projects/${slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-300 hover:text-white"
                  >
                    {projectNames[slug] ?? "Case study"}
                    <TbArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </motion.article>
          </li>
        );
      })}
    </ol>
  );
}
