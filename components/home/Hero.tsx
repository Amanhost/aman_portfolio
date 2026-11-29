import { TbArrowDown, TbArrowUpRight, TbMapPin } from "react-icons/tb";
import HeroVisual from "@/components/home/HeroVisual";
import SocialIcon from "@/components/layout/SocialIcon";
import Button from "@/components/ui/Button";
import Magnet from "@/components/ui/effects/Magnet";
import RotatingText from "@/components/ui/effects/RotatingText";
import ParticleField from "@/components/visuals/ParticleField";
import { yearsOfExperience } from "@/data/experience";
import { socialLinks } from "@/data/navigation";
import { siteConfig } from "@/lib/site";

const roles = ["AI Software Engineer", "Frontend Engineer", "React Specialist", "Cloud-Native Builder"];

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-[var(--header-h)]"
    >
      <ParticleField className="mask-radial" />
      <div className="absolute -left-40 top-1/4 h-[28rem] w-[28rem] rounded-full bg-emerald-500/12 blur-[120px]" aria-hidden="true" />
      <div className="absolute -right-32 bottom-0 h-[24rem] w-[24rem] rounded-full bg-cyan-500/10 blur-[120px]" aria-hidden="true" />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-5 pb-24 pt-12 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:pb-28">
        <div>
          <p className="inline-flex animate-enter items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] py-1.5 pl-2.5 pr-4 text-xs font-medium text-emerald-200">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for opportunities
          </p>

          <h1
            id="hero-heading"
            className="mt-8 animate-enter font-display font-semibold tracking-tight text-white [animation-delay:80ms]"
          >
            <span className="block font-mono text-base font-normal text-fg-muted sm:text-lg">Hi, I&apos;m</span>
            <span className="mt-2 block text-[clamp(3rem,9vw,6.5rem)] leading-[0.95]">
              Aman <span className="gradient-text glow-text">Prakash</span>
            </span>
          </h1>

          <p className="mt-6 flex animate-enter items-center gap-3 font-display text-xl text-fg sm:text-2xl [animation-delay:160ms]">
            <span className="h-px w-10 bg-linear-to-r from-emerald-400 to-transparent" aria-hidden="true" />
            <RotatingText texts={roles} className="text-emerald-300" />
          </p>

          <p className="mt-6 max-w-xl animate-enter text-lg leading-relaxed text-fg-muted text-pretty [animation-delay:220ms]">
            AI Software Engineer with {yearsOfExperience()}+ years of experience designing, building, and deploying
            intelligent systems, cloud-native platforms, and AI-powered applications.
          </p>

          <div className="mt-10 flex animate-enter flex-wrap items-center gap-4 [animation-delay:300ms]">
            <Magnet>
              <Button href="/projects" size="lg">
                Explore my work
                <TbArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </Button>
            </Magnet>
            <Button href="/resume" variant="secondary" size="lg">
              View résumé
            </Button>
          </div>

          <div className="mt-12 flex animate-enter flex-wrap items-center gap-x-6 gap-y-4 [animation-delay:380ms]">
            <ul className="flex items-center gap-2" aria-label="Social profiles">
              {socialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${siteConfig.name} on ${social.name}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-fg-muted transition-[color,border-color,translate] duration-300 hover:-translate-y-0.5 hover:border-emerald-400/50 hover:text-white"
                  >
                    <SocialIcon name={social.name} className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
            <span className="h-6 w-px bg-white/10" aria-hidden="true" />
            <p className="inline-flex items-center gap-2 text-sm text-fg-subtle">
              <TbMapPin className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              Based in {siteConfig.location}
            </p>
          </div>
        </div>

        <HeroVisual />
      </div>

      <a
        href="#home-stack"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.3em] text-fg-subtle transition-colors hover:text-emerald-300 md:flex"
      >
        Scroll
        <TbArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
