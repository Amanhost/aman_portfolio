import LogoLoop from "@/components/ui/effects/LogoLoop";
import { coreStack } from "@/data/skills";
import { getTechIcon } from "@/lib/tech-icons";

export default function TechStrip() {
  return (
    <section id="home-stack" aria-label="Core technologies" className="relative border-y hairline bg-ink-950/40 py-8">
      <p className="mb-6 text-center font-mono text-[0.68rem] uppercase tracking-[0.3em] text-fg-subtle">
        Tools I build with every day
      </p>
      <LogoLoop speed={38}>
        {coreStack.map(({ name, icon }) => {
          const Icon = getTechIcon(icon);
          return (
            <span
              key={name}
              className="group flex items-center gap-3 px-7 text-fg-subtle transition-colors duration-300 hover:text-white"
            >
              <Icon className="h-6 w-6 transition-colors duration-300 group-hover:text-emerald-300" aria-hidden="true" />
              <span className="font-display text-base font-medium whitespace-nowrap">{name}</span>
            </span>
          );
        })}
      </LogoLoop>
    </section>
  );
}
