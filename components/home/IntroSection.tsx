import { TbArrowUpRight } from "react-icons/tb";
import StatGrid from "@/components/sections/StatGrid";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { currentRole } from "@/data/experience";

export default function IntroSection() {
  return (
    <section aria-labelledby="intro-heading" className="relative border-y hairline bg-ink-950/50 py-24 sm:py-32">
      <div className="absolute inset-0 bg-dots mask-radial opacity-40" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            <span className="text-fg-subtle">02</span>
            <span className="h-px w-8 bg-emerald-400/60" aria-hidden="true" />
            About
          </p>
          <h2
            id="intro-heading"
            className="mt-4 font-display text-3xl font-semibold tracking-tight text-white text-balance sm:text-4xl lg:text-5xl"
          >
            My journey in tech, <span className="gradient-text">built with passion and precision.</span>
          </h2>
        </Reveal>

        <div className="space-y-8">
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-fg-muted text-pretty sm:text-xl">
              With years of experience in software development, I&apos;ve had the privilege of working on diverse
              projects that shaped my expertise in creating innovative digital solutions. Today I&apos;m a{" "}
              <span className="text-white">{currentRole.role}</span> at{" "}
              <span className="text-white">{currentRole.company}</span>,{" "}
              {currentRole.highlight.charAt(0).toLowerCase() + currentRole.highlight.slice(1)}.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <Button href="/about" variant="secondary">
              More about me
              <TbArrowUpRight className="h-4 w-4 text-emerald-300" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-2">
          <StatGrid />
        </Reveal>
      </div>
    </section>
  );
}
