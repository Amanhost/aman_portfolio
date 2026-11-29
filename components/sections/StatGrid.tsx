import CountUp from "@/components/ui/effects/CountUp";
import { experiences, yearsOfExperience } from "@/data/experience";
import { projects } from "@/data/projects";
import { getGitHubActivity } from "@/lib/github";

/** Verifiable numbers only: derived from the career data, the project list and the public GitHub API. */
export default async function StatGrid() {
  const github = await getGitHubActivity();

  const stats = [
    { value: yearsOfExperience(), suffix: "+", label: "Years building software" },
    { value: experiences.length, suffix: "", label: "Companies" },
    { value: projects.length, suffix: "", label: "Projects showcased" },
    ...(github?.publicRepos ? [{ value: github.publicRepos, suffix: "", label: "Public GitHub repos" }] : []),
  ];

  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border hairline bg-white/[0.06] sm:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col-reverse gap-2 bg-ink-850 p-6 sm:p-7">
          <dt className="text-sm text-fg-subtle">{stat.label}</dt>
          <dd className="font-display text-4xl font-semibold text-white sm:text-5xl">
            <CountUp to={stat.value} suffix={stat.suffix} duration={1400} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
