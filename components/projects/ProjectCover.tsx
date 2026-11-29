import type { ReactElement } from "react";
import type { Project, ProjectCategory } from "@/types";
import { cn } from "@/lib/utils";

const palettes: Record<ProjectCategory, [string, string]> = {
  Enterprise: ["#10b981", "#14b8a6"],
  "Full Stack": ["#22d3ee", "#10b981"],
  Cloud: ["#14b8a6", "#22d3ee"],
  Security: ["#34d399", "#0891b2"],
  Fintech: ["#2dd4bf", "#34d399"],
};

const panel = "rgba(255,255,255,0.06)";
const panelStrong = "rgba(255,255,255,0.12)";

function EnterpriseUI({ a }: { a: string }) {
  return (
    <g>
      <rect x="200" y="140" width="80" height="250" rx="8" fill={panel} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="214" y={160 + i * 28} width={i === 0 ? 52 : 40} height="8" rx="4" fill={i === 0 ? a : panelStrong} />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={296 + i * 104} y="140" width="94" height="58" rx="8" fill={panel} />
          <rect x={308 + i * 104} y="154" width="36" height="6" rx="3" fill={panelStrong} />
          <rect x={308 + i * 104} y="170" width="56" height="12" rx="4" fill={i === 1 ? a : "rgba(255,255,255,0.2)"} />
        </g>
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x="296" y={212 + i * 34} width="302" height="26" rx="6" fill={i % 2 ? "transparent" : panel} />
          <rect x="308" y={221 + i * 34} width="90" height="8" rx="4" fill={panelStrong} />
          <rect x="420" y={221 + i * 34} width="60" height="8" rx="4" fill="rgba(255,255,255,0.08)" />
          <rect x="538" y={219 + i * 34} width="46" height="12" rx="6" fill={i === 1 ? a : "rgba(16,185,129,0.25)"} opacity="0.8" />
        </g>
      ))}
    </g>
  );
}

function ChatUI({ a, b }: { a: string; b: string }) {
  const bubbles = [
    { x: 216, y: 150, w: 180, right: false },
    { x: 404, y: 196, w: 190, right: true },
    { x: 216, y: 242, w: 140, right: false },
    { x: 444, y: 288, w: 150, right: true },
  ];
  return (
    <g>
      {bubbles.map(({ x, y, w, right }, i) => (
        <g key={i}>
          {!right && <circle cx={x - 2} cy={y + 34} r="9" fill={panelStrong} />}
          <rect x={right ? x : x + 14} y={y} width={w} height="36" rx="14" fill={right ? a : panel} opacity={right ? 0.85 : 1} />
          <rect x={(right ? x : x + 14) + 14} y={y + 14} width={w * 0.6} height="8" rx="4" fill={right ? "rgba(4,6,11,0.45)" : panelStrong} />
        </g>
      ))}
      <rect x="216" y="346" width="378" height="36" rx="18" fill={panel} stroke={panelStrong} />
      <circle cx="574" cy="364" r="12" fill={b} />
      <circle cx="584" cy="150" r="5" fill={b} />
    </g>
  );
}

function CloudUI({ a, b }: { a: string; b: string }) {
  const nodes = [
    { x: 400, y: 260, r: 30 },
    { x: 270, y: 180, r: 18 },
    { x: 540, y: 170, r: 20 },
    { x: 260, y: 340, r: 16 },
    { x: 545, y: 345, r: 18 },
    { x: 400, y: 150, r: 12 },
  ];
  return (
    <g>
      {nodes.slice(1).map((node, i) => (
        <line key={i} x1="400" y1="260" x2={node.x} y2={node.y} stroke={a} strokeOpacity="0.45" strokeDasharray="4 6" />
      ))}
      {nodes.map((node, i) => (
        <g key={i}>
          <circle cx={node.x} cy={node.y} r={node.r + 10} fill={i === 0 ? a : b} opacity="0.12" />
          <circle cx={node.x} cy={node.y} r={node.r} fill="#0d121d" stroke={i === 0 ? a : panelStrong} strokeWidth="2" />
          <circle cx={node.x} cy={node.y} r={node.r / 3} fill={i === 0 ? a : b} />
        </g>
      ))}
    </g>
  );
}

function SecurityUI({ a, b }: { a: string; b: string }) {
  return (
    <g>
      <path
        d="M300 150 l60 22 v54 c0 46 -30 74 -60 86 c-30 -12 -60 -40 -60 -86 v-54 z"
        fill="rgba(16,185,129,0.12)"
        stroke={a}
        strokeWidth="2"
      />
      <rect x="284" y="226" width="32" height="26" rx="5" fill={a} />
      <path d="M290 226 v-10 a10 10 0 0 1 20 0 v10" fill="none" stroke={a} strokeWidth="3" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="394" y={160 + i * 50} width="200" height="36" rx="8" fill={panel} />
          <circle cx="414" cy={178 + i * 50} r="8" fill={panelStrong} />
          <rect x="432" y={174 + i * 50} width="80" height="8" rx="4" fill={panelStrong} />
          <rect x="536" y={171 + i * 50} width="44" height="14" rx="7" fill={i === 2 ? "rgba(255,255,255,0.1)" : b} opacity="0.75" />
        </g>
      ))}
    </g>
  );
}

function FintechUI({ a, b }: { a: string; b: string }) {
  return (
    <g>
      <rect x="214" y="150" width="190" height="118" rx="14" fill={a} opacity="0.85" />
      <rect x="232" y="170" width="30" height="22" rx="4" fill="rgba(4,6,11,0.35)" />
      <rect x="232" y="232" width="120" height="8" rx="4" fill="rgba(4,6,11,0.45)" />
      <rect x="232" y="248" width="70" height="6" rx="3" fill="rgba(4,6,11,0.3)" />
      <rect x="420" y="150" width="174" height="118" rx="14" fill={panel} />
      <polyline
        points="436,240 466,222 494,230 522,196 552,206 580,170"
        fill="none"
        stroke={b}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="214" y={284 + i * 34} width="380" height="26" rx="6" fill={i % 2 ? "transparent" : panel} />
          <rect x="228" y={293 + i * 34} width="110" height="8" rx="4" fill={panelStrong} />
          <rect x="530" y={293 + i * 34} width="50" height="8" rx="4" fill={i === 0 ? b : "rgba(255,255,255,0.15)"} />
        </g>
      ))}
    </g>
  );
}

const scenes: Record<ProjectCategory, (props: { a: string; b: string }) => ReactElement> = {
  Enterprise: EnterpriseUI,
  "Full Stack": ChatUI,
  Cloud: CloudUI,
  Security: SecurityUI,
  Fintech: FintechUI,
};

interface ProjectCoverProps {
  project: Project;
  className?: string;
  /** Distinguishes SVG ids when the same project renders more than once on a page. */
  idSuffix?: string;
}

/** Generated cover art: an abstract interface in the project's category style. */
export default function ProjectCover({ project, className, idSuffix = "card" }: ProjectCoverProps) {
  const [a, b] = palettes[project.category];
  const Scene = scenes[project.category];
  const id = `${project.slug}-${idSuffix}`;

  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      className={cn("h-full w-full", className)}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${id}-glow`} cx="0.75" cy="0.15" r="0.8">
          <stop offset="0" stopColor={a} stopOpacity="0.45" />
          <stop offset="0.55" stopColor={b} stopOpacity="0.08" />
          <stop offset="1" stopColor="#070a11" stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}-grid`} width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,0.05)" />
        </pattern>
        <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.55" stopColor="#070a11" stopOpacity="0" />
          <stop offset="1" stopColor="#070a11" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      <rect width="800" height="500" fill="#0a0e17" />
      <rect width="800" height="500" fill={`url(#${id}-grid)`} />
      <rect width="800" height="500" fill={`url(#${id}-glow)`} />

      <g>
        <rect x="180" y="96" width="440" height="320" rx="18" fill="rgba(13,18,29,0.92)" stroke="rgba(255,255,255,0.1)" />
        <circle cx="204" cy="118" r="5" fill="#f87171" opacity="0.7" />
        <circle cx="222" cy="118" r="5" fill="#fbbf24" opacity="0.7" />
        <circle cx="240" cy="118" r="5" fill="#34d399" opacity="0.7" />
        <rect x="430" y="112" width="170" height="12" rx="6" fill="rgba(255,255,255,0.05)" />
        <Scene a={a} b={b} />
      </g>

      <text
        x="40"
        y="470"
        fill="rgba(255,255,255,0.07)"
        fontSize="120"
        fontWeight="700"
        fontFamily="ui-sans-serif, system-ui"
        letterSpacing="-4"
      >
        {String(project.id).padStart(2, "0")}
      </text>
      <rect width="800" height="500" fill={`url(#${id}-fade)`} />
    </svg>
  );
}
