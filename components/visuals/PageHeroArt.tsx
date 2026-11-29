import { cn } from "@/lib/utils";

export type HeroArtVariant = "about" | "projects" | "skills" | "experience" | "resume" | "contact";

const frame = "pointer-events-none absolute top-[var(--header-h)] bottom-0 right-0 hidden w-[46%] items-center justify-center md:flex";

function AboutArt() {
  return (
    <div className={frame} aria-hidden="true">
      <svg viewBox="0 0 400 400" className="h-[22rem] w-[22rem] animate-spin-slower opacity-70">
        {[60, 100, 140, 180].map((r, i) => (
          <circle
            key={r}
            cx="200"
            cy="200"
            r={r}
            fill="none"
            stroke="url(#about-arc)"
            strokeWidth="1"
            strokeDasharray={i % 2 ? "2 10" : "120 40"}
          />
        ))}
        <defs>
          <linearGradient id="about-arc" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#34d399" stopOpacity="0.9" />
            <stop offset="1" stopColor="#22d3ee" stopOpacity="0.1" />
          </linearGradient>
        </defs>
      </svg>
      <span className="absolute font-display text-[9rem] font-bold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_rgba(52,211,153,0.35)]">
        AP
      </span>
    </div>
  );
}

function ProjectsArt() {
  return (
    <div className={frame} aria-hidden="true">
      <div className="absolute bottom-0 h-1/2 w-full bg-grid [transform:perspective(500px)_rotateX(62deg)] [transform-origin:bottom] mask-radial opacity-70" />
      {[
        "left-[12%] top-[22%] w-40 rotate-[-8deg] animate-float",
        "left-[40%] top-[12%] w-48 rotate-[4deg] animate-float-slow [animation-delay:1.2s]",
        "left-[58%] top-[40%] w-36 rotate-[10deg] animate-float [animation-delay:2.4s]",
      ].map((position) => (
        <div key={position} className={cn("absolute aspect-[4/3] rounded-xl surface p-2", position)}>
          <div className="mb-2 flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-red-400/70" />
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400/70" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/70" />
          </div>
          <div className="h-[calc(100%-0.875rem)] rounded-md bg-linear-to-br from-emerald-500/25 via-teal-500/10 to-cyan-500/20" />
        </div>
      ))}
    </div>
  );
}

function SkillsArt() {
  const dots = [
    { r: 70, angle: 20 },
    { r: 70, angle: 200 },
    { r: 115, angle: 80 },
    { r: 115, angle: 250 },
    { r: 160, angle: 140 },
    { r: 160, angle: 320 },
  ];
  return (
    <div className={frame} aria-hidden="true">
      <svg viewBox="0 0 400 400" className="h-[22rem] w-[22rem]">
        {[70, 115, 160].map((r) => (
          <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="rgba(255,255,255,0.08)" />
        ))}
        <g className="origin-center animate-spin-slow [transform-box:view-box]">
          {dots.map(({ r, angle }) => {
            const rad = (angle * Math.PI) / 180;
            return (
              <circle
                key={`${r}-${angle}`}
                cx={200 + r * Math.cos(rad)}
                cy={200 + r * Math.sin(rad)}
                r="5"
                fill="#34d399"
                className="drop-shadow-[0_0_8px_rgba(52,211,153,0.9)]"
              />
            );
          })}
        </g>
        <circle cx="200" cy="200" r="26" fill="rgba(16,185,129,0.12)" stroke="rgba(52,211,153,0.6)" />
      </svg>
    </div>
  );
}

function ExperienceArt() {
  return (
    <div className={frame} aria-hidden="true">
      <svg viewBox="0 0 400 360" className="h-[20rem] w-[22rem]">
        <defs>
          <linearGradient id="exp-line" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#34d399" />
            <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[90, 200, 310].map((x, i) => (
          <g key={x}>
            <line x1={x} y1={20 + i * 40} x2={x} y2="350" stroke="url(#exp-line)" strokeWidth="1.5" />
            <circle cx={x} cy={20 + i * 40} r="7" fill="#070a11" stroke="#34d399" strokeWidth="2" />
            <rect x={x - 46} y={60 + i * 40} width="92" height="10" rx="5" fill="rgba(255,255,255,0.08)" />
            <rect x={x - 30} y={80 + i * 40} width="60" height="8" rx="4" fill="rgba(255,255,255,0.05)" />
          </g>
        ))}
      </svg>
    </div>
  );
}

function ResumeArt() {
  return (
    <div className={frame} aria-hidden="true">
      {[
        "rotate-[-10deg] translate-x-[-30%] opacity-40",
        "rotate-[-3deg] translate-x-[-10%] opacity-70",
        "rotate-[5deg] translate-x-[12%]",
      ].map((transform) => (
        <div key={transform} className={cn("absolute h-64 w-48 rounded-xl surface p-5", transform)}>
          <div className="h-3 w-24 rounded bg-emerald-400/50" />
          <div className="mt-2 h-2 w-16 rounded bg-white/15" />
          <div className="mt-6 space-y-2">
            {[100, 90, 95, 70, 85, 60, 92, 75].map((width, i) => (
              <div key={i} className="h-1.5 rounded bg-white/10" style={{ width: `${width}%` }} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ContactArt() {
  return (
    <div className={frame} aria-hidden="true">
      {[0, 1, 2].map((ring) => (
        <span
          key={ring}
          className="absolute h-72 w-72 rounded-full border border-emerald-400/40 animate-pulse-ring"
          style={{ animationDelay: `${ring * 1.05}s` }}
        />
      ))}
      <span className="relative flex h-20 w-20 items-center justify-center rounded-full surface">
        <svg className="h-8 w-8 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      </span>
    </div>
  );
}

const variants: Record<HeroArtVariant, () => React.ReactElement> = {
  about: AboutArt,
  projects: ProjectsArt,
  skills: SkillsArt,
  experience: ExperienceArt,
  resume: ResumeArt,
  contact: ContactArt,
};

export default function PageHeroArt({ variant }: { variant: HeroArtVariant }) {
  const Art = variants[variant];
  return <Art />;
}
