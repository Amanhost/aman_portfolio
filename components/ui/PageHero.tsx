import type { ReactNode } from "react";
import Breadcrumbs, { type Crumb } from "@/components/ui/Breadcrumbs";
import PageHeroArt, { type HeroArtVariant } from "@/components/visuals/PageHeroArt";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  crumbs: Crumb[];
  art: HeroArtVariant;
  children?: ReactNode;
}

/**
 * Opening band for every inner page: breadcrumbs, the page's single H1, and route-specific artwork.
 * The entrance is CSS-driven so the heading paints before hydration.
 */
export default function PageHero({ eyebrow, title, description, crumbs, art, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b hairline pt-[calc(var(--header-h)+3.5rem)] pb-16 sm:pb-20 lg:pb-24">
      <div className="absolute inset-0 bg-grid mask-radial opacity-40" aria-hidden="true" />
      <div
        className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-emerald-500/15 blur-[120px]"
        aria-hidden="true"
      />
      <PageHeroArt variant={art} />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="animate-enter">
          <Breadcrumbs items={crumbs} />
        </div>
        <div className="mt-10 max-w-2xl lg:max-w-3xl">
          <p className="eyebrow animate-enter [animation-delay:60ms]">{eyebrow}</p>
          <h1 className="mt-5 animate-enter font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white text-balance [animation-delay:120ms] sm:text-5xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-xl animate-enter text-lg leading-relaxed text-fg-muted text-pretty [animation-delay:200ms]">
            {description}
          </p>
          {children && <div className="mt-9 animate-enter [animation-delay:280ms]">{children}</div>}
        </div>
      </div>
    </section>
  );
}
