import { FaGithub } from "react-icons/fa";
import { TbArrowUpRight } from "react-icons/tb";
import GitHubCalendar from "@/components/sections/GitHubCalendar";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { getGitHubActivity, GITHUB_USERNAME } from "@/lib/github";

const profileUrl = `https://github.com/${GITHUB_USERNAME}`;

export default async function GitHubSection({ index }: { index?: string }) {
  const github = await getGitHubActivity();

  return (
    <section aria-labelledby="github-heading" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
      <SectionHeading
        id="github-heading"
        index={index}
        eyebrow="Open source"
        title="Connect on GitHub"
        description="Check out my latest projects and contributions."
      />

      <Reveal className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_17rem]">
        <div className="min-w-0 rounded-3xl surface p-6 sm:p-8">
          {github ? (
            <GitHubCalendar days={github.days} total={github.totalLastYear} />
          ) : (
            <p className="text-sm text-fg-muted">
              The contribution calendar is temporarily unavailable. Visit the profile for the latest activity.
            </p>
          )}
        </div>

        <div className="flex flex-col justify-between gap-8 rounded-3xl border border-emerald-400/15 bg-linear-to-b from-emerald-500/[0.08] to-transparent p-6 sm:p-8">
          <div>
            <FaGithub className="h-9 w-9 text-white" aria-hidden="true" />
            <p className="mt-4 font-mono text-sm text-fg-muted">@{GITHUB_USERNAME}</p>
            {github && (
              <dl className="mt-6 grid grid-cols-2 gap-4">
                <div>
                  <dt className="text-xs text-fg-subtle">Public repos</dt>
                  <dd className="font-display text-3xl font-semibold text-white">{github.publicRepos}</dd>
                </div>
                <div>
                  <dt className="text-xs text-fg-subtle">Last year</dt>
                  <dd className="font-display text-3xl font-semibold text-white">{github.totalLastYear}</dd>
                </div>
              </dl>
            )}
          </div>
          <Button href={profileUrl} className="w-full">
            View GitHub profile
            <TbArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
