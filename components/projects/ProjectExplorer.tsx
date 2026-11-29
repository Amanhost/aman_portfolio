"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { TbSearch, TbX } from "react-icons/tb";
import ProjectCard from "@/components/projects/ProjectCard";
import { projectCategories, projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import type { ProjectCategory } from "@/types";

type Filter = "All" | ProjectCategory;

const filters: Filter[] = ["All", ...projectCategories];

const matches = (query: string, values: string[]) => {
  const needle = query.trim().toLowerCase();
  return !needle || values.some((value) => value.toLowerCase().includes(needle));
};

export default function ProjectExplorer() {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const counts = useMemo(() => {
    const result: Record<string, number> = { All: projects.length };
    for (const project of projects) result[project.category] = (result[project.category] ?? 0) + 1;
    return result;
  }, []);

  const visible = useMemo(
    () =>
      projects.filter(
        (project) =>
          (filter === "All" || project.category === filter) &&
          matches(deferredQuery, [project.title, project.description, project.category, ...project.technologies]),
      ),
    [filter, deferredQuery],
  );

  const reset = () => {
    setFilter("All");
    setQuery("");
  };

  return (
    <div>
      <div className="sticky top-[calc(var(--header-h)+0.75rem)] z-20 -mx-2 mb-10 flex flex-col gap-4 rounded-2xl border border-white/[0.07] bg-ink-900/80 p-2 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
        <LayoutGroup id="project-filters">
          <div role="group" aria-label="Filter by category" className="flex gap-1 overflow-x-auto [scrollbar-width:none]">
            {filters.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  aria-pressed={active}
                  className={cn(
                    "relative shrink-0 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors duration-300",
                    active ? "text-ink-950" : "text-fg-muted hover:text-white",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-active"
                      className="absolute inset-0 rounded-xl bg-linear-to-r from-emerald-400 to-teal-400"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative">
                    {item}
                    <span className={cn("ml-1.5 font-mono text-[0.7rem]", active ? "text-ink-950/70" : "text-fg-subtle")}>
                      {counts[item] ?? 0}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <div className="relative lg:w-72">
          <label htmlFor="project-search" className="sr-only">
            Search projects
          </label>
          <TbSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-subtle" aria-hidden="true" />
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name or technology"
            autoComplete="off"
            className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] py-2.5 pl-10 pr-10 text-sm text-white placeholder:text-fg-subtle transition-colors focus:border-emerald-400/50 focus:outline-hidden [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-fg-subtle hover:bg-white/5 hover:text-white"
            >
              <TbX className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <p className="mb-6 font-mono text-xs text-fg-subtle" role="status" aria-live="polite">
        Showing {visible.length} of {projects.length} projects
        {filter !== "All" && ` in ${filter}`}
        {deferredQuery.trim() && ` matching “${deferredQuery.trim()}”`}
      </p>

      <motion.ul layout className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <motion.li
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectCard project={project} headingLevel="h2" />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {visible.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center rounded-3xl border border-dashed border-white/10 px-6 py-20 text-center"
          >
            <TbSearch className="h-10 w-10 text-fg-subtle" aria-hidden="true" />
            <p className="mt-4 font-display text-xl font-semibold text-white">No projects match that search</p>
            <p className="mt-2 text-sm text-fg-muted">Try another technology or clear the filters.</p>
            <button
              type="button"
              onClick={reset}
              className="mt-6 rounded-xl border border-emerald-400/40 px-5 py-2.5 text-sm font-medium text-emerald-300 transition-colors hover:bg-emerald-400/10"
            >
              Reset filters
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
