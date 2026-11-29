import { TbArrowUpRight, TbMail } from "react-icons/tb";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import Magnet from "@/components/ui/effects/Magnet";
import { siteConfig } from "@/lib/site";

interface ContactCTAProps {
  title?: string;
  description?: string;
}

/** Closing call to action shared by every page. */
export default function ContactCTA({
  title = "Let's build something exceptional.",
  description = "Have a project, a role, or an idea worth shipping? My inbox is always open.",
}: ContactCTAProps) {
  return (
    <section aria-labelledby="contact-cta-heading" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-emerald-400/15 bg-ink-850 px-6 py-16 text-center sm:px-12 sm:py-20">
        <div className="absolute inset-0 bg-grid mask-radial opacity-60" aria-hidden="true" />
        <div
          className="absolute left-1/2 top-0 h-72 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/25 blur-[110px]"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-24 right-0 h-64 w-64 rounded-full bg-cyan-500/15 blur-[100px]"
          aria-hidden="true"
        />

        <div className="relative">
          <p className="eyebrow inline-flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for opportunities
          </p>
          <h2
            id="contact-cta-heading"
            className="mx-auto mt-6 max-w-3xl font-display text-4xl font-semibold tracking-tight text-white text-balance sm:text-5xl lg:text-6xl"
          >
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-fg-muted text-pretty">{description}</p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Magnet>
              <Button href="/contact" size="lg">
                Start a conversation
                <TbArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </Button>
            </Magnet>
            <Button href={`mailto:${siteConfig.email}`} variant="secondary" size="lg">
              <TbMail className="h-5 w-5 text-emerald-300" aria-hidden="true" />
              {siteConfig.email}
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
