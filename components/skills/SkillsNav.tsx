"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SkillsNavProps {
  items: { id: string; title: string; count: number }[];
}

/** Category index that tracks the section currently in view. */
export default function SkillsNav({ items }: SkillsNavProps) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => node !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="Skill categories">
      <ul className="flex gap-1 overflow-x-auto [scrollbar-width:none] lg:flex-col">
        {items.map((item) => {
          const current = active === item.id;
          return (
            <li key={item.id} className="relative shrink-0">
              {current && (
                <motion.span
                  layoutId="skills-nav-active"
                  className="absolute inset-0 rounded-xl border border-emerald-400/25 bg-emerald-400/[0.07]"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  aria-hidden="true"
                />
              )}
              <a
                href={`#${item.id}`}
                aria-current={current ? "true" : undefined}
                className={cn(
                  "relative flex items-center justify-between gap-6 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                  current ? "text-white" : "text-fg-muted hover:text-white",
                )}
              >
                {item.title}
                <span className="font-mono text-[0.7rem] text-fg-subtle">{item.count}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
