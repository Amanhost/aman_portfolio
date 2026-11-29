import type { ReactNode } from "react";
import Link from "next/link";
import { TbArrowUpRight } from "react-icons/tb";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id?: string;
  index?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  action?: { label: string; href: string };
  className?: string;
}

/** Eyebrow + display heading pair used to open every section. */
export default function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  description,
  align = "left",
  action,
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "mb-12 flex flex-col gap-6 md:mb-16",
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <Reveal className={cn("max-w-2xl", centered && "mx-auto")}>
        <p className={cn("eyebrow flex items-center gap-3", centered && "justify-center")}>
          {index && <span className="text-fg-subtle">{index}</span>}
          <span className="h-px w-8 bg-emerald-400/60" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2
          id={id}
          className="mt-4 font-display text-3xl font-semibold tracking-tight text-white text-balance sm:text-4xl lg:text-5xl"
        >
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-base leading-relaxed text-fg-muted text-pretty sm:text-lg">{description}</p>
        )}
      </Reveal>

      {action && (
        <Reveal delay={0.1} className="shrink-0">
          <Link
            href={action.href}
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-emerald-400/50 hover:text-white"
          >
            {action.label}
            <TbArrowUpRight
              className="h-4 w-4 text-emerald-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </Reveal>
      )}
    </div>
  );
}
