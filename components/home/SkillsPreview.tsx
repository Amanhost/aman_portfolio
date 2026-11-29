import Link from "next/link";
import { TbArrowUpRight } from "react-icons/tb";
import SpotlightCard from "@/components/ui/effects/SpotlightCard";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillPreviewIds, techCategories } from "@/data/skills";
import { getTechIcon } from "@/lib/tech-icons";

const preview = skillPreviewIds
  .map((id) => techCategories.find((category) => category.id === id))
  .filter((category) => category !== undefined);

export default function SkillsPreview() {
  return (
    <section aria-labelledby="skills-preview-heading" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        id="skills-preview-heading"
        index="03"
        eyebrow="Capabilities"
        title={
          <>
            A toolkit that spans <span className="gradient-text">interface to infrastructure</span>
          </>
        }
        action={{ label: "Full skill map", href: "/skills" }}
      />

      <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {preview.map((category) => (
          <StaggerItem key={category.id} className="h-full">
            <SpotlightCard className="group h-full rounded-3xl surface p-6 transition-colors duration-500 hover:border-emerald-400/25">
              <div className="relative flex h-full flex-col">
                <div className="flex -space-x-2" aria-hidden="true">
                  {category.items.slice(0, 4).map((item) => {
                    const Icon = getTechIcon(item.icon);
                    return (
                      <span
                        key={item.name}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-ink-800 text-fg-muted transition-[color,translate] duration-500 group-hover:text-emerald-300 group-hover:[&:nth-child(even)]:-translate-y-1"
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                    );
                  })}
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-white">{category.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{category.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {category.items.slice(0, 5).map((item) => (
                    <li key={item.name} className="rounded-md bg-white/[0.04] px-2 py-1 text-[0.72rem] text-fg-muted">
                      {item.name}
                    </li>
                  ))}
                  {category.items.length > 5 && (
                    <li className="rounded-md px-2 py-1 text-[0.72rem] text-emerald-300">
                      +{category.items.length - 5} more
                    </li>
                  )}
                </ul>
                <Link
                  href={`/skills#${category.id}`}
                  className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-emerald-300 after:absolute after:inset-0 after:content-['']"
                >
                  Explore {category.title.toLowerCase()}
                  <TbArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
