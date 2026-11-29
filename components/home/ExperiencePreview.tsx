import Link from "next/link";
import { TbArrowUpRight } from "react-icons/tb";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { experiences } from "@/data/experience";

export default function ExperiencePreview() {
  return (
    <section aria-labelledby="experience-preview-heading" className="relative border-t hairline py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="experience-preview-heading"
          index="04"
          eyebrow="Experience"
          title={
            <>
              Where I&apos;ve <span className="gradient-text">shipped</span>
            </>
          }
          action={{ label: "Full timeline", href: "/experience" }}
        />

        <Stagger as="ol" className="relative border-l hairline">
          {experiences.map((job) => (
            <StaggerItem as="li" key={job.slug} className="group relative">
              <span
                className="absolute -left-[5px] top-9 h-[9px] w-[9px] rounded-full border border-emerald-400 bg-ink-900 transition-[background-color,box-shadow] duration-300 group-hover:bg-emerald-400 group-hover:shadow-[0_0_14px_rgba(52,211,153,0.9)]"
                aria-hidden="true"
              />
              <Link
                href={`/experience#${job.slug}`}
                className="ml-6 grid gap-3 rounded-2xl border border-transparent p-5 transition-colors duration-300 hover:border-white/[0.07] hover:bg-white/[0.02] sm:ml-10 sm:grid-cols-[11rem_1fr_auto] sm:items-baseline sm:gap-8 sm:p-6"
              >
                <span className="font-mono text-xs uppercase tracking-wider text-emerald-300/80">{job.time}</span>
                <span>
                  <span className="block font-display text-xl font-semibold text-white">{job.role}</span>
                  <span className="mt-1 block text-sm text-fg-muted">
                    {job.company} · {job.location}
                  </span>
                  <span className="mt-3 block text-sm leading-relaxed text-fg-subtle">{job.highlight}</span>
                </span>
                <TbArrowUpRight
                  className="hidden h-5 w-5 text-fg-subtle transition-[color,translate] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-300 sm:block"
                  aria-hidden="true"
                />
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
