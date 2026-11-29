import type { ContributionDay } from "@/lib/github";
import { cn } from "@/lib/utils";

const levelClass = [
  "bg-white/[0.05]",
  "bg-emerald-900/80",
  "bg-emerald-700",
  "bg-emerald-500",
  "bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.6)]",
] as const;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const parse = (date: string) => new Date(`${date}T00:00:00Z`);

/** Groups days into Sunday-first week columns, padding the first week so rows line up with weekdays. */
function toWeeks(days: ContributionDay[]) {
  const weeks: (ContributionDay | null)[][] = [];
  let week: (ContributionDay | null)[] = Array.from({ length: parse(days[0]!.date).getUTCDay() }, () => null);
  for (const day of days) {
    week.push(day);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length) weeks.push(week);
  return weeks;
}

const describe = (day: ContributionDay) => {
  const label = parse(day.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  return `${day.count === 0 ? "No" : day.count} contribution${day.count === 1 ? "" : "s"} on ${label}`;
};

/** Server-rendered contribution heatmap for the last year. */
export default function GitHubCalendar({ days, total }: { days: ContributionDay[]; total: number }) {
  if (!days.length) return null;
  const weeks = toWeeks(days);

  const monthLabels = weeks.map((week, index) => {
    const first = week.find((day) => day !== null);
    if (!first) return null;
    const month = parse(first.date).getUTCMonth();
    const previous = weeks[index - 1]?.find((day) => day !== null);
    return index === 0 || (previous && parse(previous.date).getUTCMonth() !== month) ? MONTHS[month] : null;
  });

  return (
    <figure className="min-w-0">
      <div className="overflow-x-auto pb-2 [scrollbar-width:thin]">
        <div className="flex w-full min-w-[46rem] flex-col gap-2">
          <div className="flex gap-[3px] pl-8 font-mono text-[0.62rem] text-fg-subtle" aria-hidden="true">
            {monthLabels.map((label, index) => (
              <span key={index} className="min-w-0 flex-1 overflow-visible whitespace-nowrap">
                {label}
              </span>
            ))}
          </div>
          <div className="flex gap-[3px]">
            <div className="mr-1 flex w-7 shrink-0 flex-col gap-[3px] font-mono text-[0.6rem] text-fg-subtle" aria-hidden="true">
              {["", "Mon", "", "Wed", "", "Fri", ""].map((label, index) => (
                <span key={index} className="flex flex-1 items-center">
                  {label}
                </span>
              ))}
            </div>
            <div
              className="flex flex-1 gap-[3px]"
              role="img"
              aria-label={`GitHub contribution heatmap: ${total} contributions in the last year`}
            >
              {weeks.map((week, weekIndex) => (
                <div key={weekIndex} className="flex min-w-0 flex-1 flex-col gap-[3px]">
                  {week.map((day, dayIndex) =>
                    day ? (
                      <span
                        key={day.date}
                        title={describe(day)}
                        className={cn(
                          "aspect-square w-full rounded-[3px] transition-transform duration-200 hover:scale-150",
                          levelClass[day.level],
                        )}
                      />
                    ) : (
                      <span key={`pad-${dayIndex}`} className="aspect-square w-full" />
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-fg-subtle">
        <span>
          <span className="font-semibold text-white">{total}</span> contributions in the last year
        </span>
        <span className="flex items-center gap-1.5" aria-hidden="true">
          Less
          {levelClass.map((className, level) => (
            <span key={level} className={cn("h-[11px] w-[11px] rounded-[3px]", className)} />
          ))}
          More
        </span>
      </figcaption>
    </figure>
  );
}
