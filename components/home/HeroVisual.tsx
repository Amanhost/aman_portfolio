import Image from "next/image";
import { SiNextdotjs, SiNodedotjs, SiReact } from "react-icons/si";
import { TbBrandOpenai } from "react-icons/tb";
import { currentRole } from "@/data/experience";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const chips = [
  { name: "React", Icon: SiReact, className: "-left-6 top-[14%] animate-float", color: "text-cyan-300" },
  { name: "Next.js", Icon: SiNextdotjs, className: "-right-8 top-[30%] animate-float-slow [animation-delay:1.4s]", color: "text-white" },
  { name: "OpenAI", Icon: TbBrandOpenai, className: "-left-10 bottom-[34%] animate-float-slow [animation-delay:2.2s]", color: "text-emerald-300" },
  { name: "Node.js", Icon: SiNodedotjs, className: "-right-4 bottom-[12%] animate-float [animation-delay:0.8s]", color: "text-green-400" },
];

const company = currentRole.company.replace(/ India Pvt Ltd\.?$/, "");

/** Portrait inside a rotating gradient frame, orbited by the core stack and a live-looking code card. */
export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[22rem] animate-enter [animation-delay:200ms] sm:max-w-[26rem] lg:max-w-[28rem]">
      <div className="absolute -inset-[14%] rounded-full border border-dashed border-emerald-400/15 animate-spin-slower" aria-hidden="true" />
      <div className="absolute -inset-[4%] rounded-full border border-white/[0.04]" aria-hidden="true" />
      <div className="absolute inset-[10%] rounded-full bg-emerald-500/25 blur-[90px]" aria-hidden="true" />

      <div className="conic-frame rounded-[2.25rem]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2.25rem] bg-ink-800">
          <Image
            src={siteConfig.profileImage}
            alt="Portrait of Aman Prakash, Software Engineer"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1024px) 448px, (min-width: 640px) 416px, 352px"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-linear-to-b from-ink-950/70 via-transparent to-ink-950/60" aria-hidden="true" />
          <div className="absolute inset-x-4 top-4 flex items-center justify-between rounded-2xl border border-white/10 bg-ink-950/60 px-4 py-3 backdrop-blur-md">
            <div>
              <p className="font-display text-sm font-semibold text-white">{currentRole.role}</p>
              <p className="text-xs text-fg-muted">@ {company}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 text-[0.68rem] font-medium text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              Open to work
            </span>
          </div>
        </div>
      </div>

      <ul className="hidden sm:block" aria-label="Core stack">
        {chips.map(({ name, Icon, className, color }) => (
          <li
            key={name}
            className={cn(
              "absolute flex items-center gap-2 rounded-xl border border-white/10 bg-ink-850/85 px-3 py-2 text-xs font-medium text-fg shadow-[0_12px_30px_-12px_rgba(0,0,0,0.7)] backdrop-blur-md",
              className,
            )}
          >
            <Icon className={cn("h-4 w-4", color)} aria-hidden="true" />
            {name}
          </li>
        ))}
      </ul>

      <figure
        className="absolute -bottom-10 -left-4 hidden w-64 rounded-2xl border border-white/10 bg-ink-950/90 p-4 font-mono text-[0.7rem] leading-relaxed shadow-2xl backdrop-blur-md md:block lg:-left-16"
        aria-label="Profile summary written as code"
      >
        <div className="mb-3 flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-red-400/70" />
          <span className="h-2 w-2 rounded-full bg-amber-400/70" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
          <span className="ml-2 text-fg-subtle">engineer.ts</span>
        </div>
        <pre className="whitespace-pre text-fg-muted">
          <code>
            <span className="text-cyan-300">const</span> <span className="text-white">engineer</span> = {"{"}
            {"\n  "}name: <span className="text-emerald-300">&quot;{siteConfig.name}&quot;</span>,
            {"\n  "}role: <span className="text-emerald-300">&quot;{currentRole.role}&quot;</span>,
            {"\n  "}company: <span className="text-emerald-300">&quot;{company}&quot;</span>,
            {"\n  "}focus: [<span className="text-emerald-300">&quot;React&quot;</span>, <span className="text-emerald-300">&quot;AI&quot;</span>],
            {"\n  "}available: <span className="text-cyan-300">true</span>,
            {"\n"}
            {"}"};
          </code>
        </pre>
      </figure>
    </div>
  );
}
