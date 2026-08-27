import { ArrowUpRight } from "lucide-react";
import { getContributions } from "@/lib/github";

/** Amber stepped in oklab, so the five rungs are perceptually even. */
const LEVEL = [
  "var(--color-surface)",
  "color-mix(in oklab, var(--color-accent) 22%, var(--color-surface))",
  "color-mix(in oklab, var(--color-accent) 45%, var(--color-surface))",
  "color-mix(in oklab, var(--color-accent) 70%, var(--color-surface))",
  "var(--color-accent)",
] as const;

const WEEKDAY = { 1: "Mon", 3: "Wed", 5: "Fri" } as const;

const MONTH = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });

export async function Contributions({ user }: { user: string }): Promise<React.ReactNode> {
  const data = await getContributions(user);

  // GitHub unreachable, or its markup moved. This used to return null, which was
  // safe when the section stood alone but punches a hole in the glance grid.
  // The fallback keeps the cell filled and still sends the visitor somewhere real.
  if (!data) {
    return (
      <div className="flex min-h-40 flex-col justify-between gap-6">
        <h3 className="eyebrow text-muted">Contributions</h3>
        <a
          href={`https://github.com/${user}`}
          target="_blank"
          rel="noreferrer noopener"
          className="group inline-flex w-fit items-center gap-2 font-mono text-2xs uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:text-accent"
        >
          View the calendar on GitHub
          <ArrowUpRight
            aria-hidden="true"
            strokeWidth={2}
            className="size-4 transition-transform duration-150 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      </div>
    );
  }

  const months: { col: number; label: string }[] = [];
  for (const day of data.days) {
    if (day.row !== 0) continue;
    const label = MONTH.format(new Date(`${day.date}T00:00:00Z`));
    const previous = months.at(-1);
    if (previous?.label === label) continue;
    // Skip a label that would collide with the one before it.
    if (previous && day.col - previous.col < 3) continue;
    months.push({ col: day.col, label });
  }

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h3 className="eyebrow text-muted">Contributions</h3>
        <p className="font-mono text-2xs uppercase tracking-[0.14em] text-dim">
          <span className="tabular-nums text-fg">{data.total.toLocaleString("en")}</span> in the
          last year
          <span aria-hidden="true" className="px-2 text-border">
            ·
          </span>
          <span className="tabular-nums text-fg">{data.activeDays}</span> active days
        </p>
      </div>

      {/* 53 fixed-width columns cannot compress to a phone, so the grid keeps
          its size and the container scrolls. */}
      <div className="mt-4 overflow-x-auto pb-2 pt-9">
        <div
          className="w-max [--cell:0.6875rem] [--gap:0.1875rem]"
          style={{ ["--cols" as string]: data.weeks }}
        >
          <div
            aria-hidden="true"
            className="mb-1.5 grid gap-[var(--gap)] pl-8 font-mono text-[0.625rem] text-dim"
            style={{ gridTemplateColumns: `repeat(${data.weeks}, var(--cell))` }}
          >
            {months.map((month) => (
              <span key={month.col} style={{ gridColumn: month.col + 1 }}>
                {month.label}
              </span>
            ))}
          </div>

          <div className="flex gap-2">
            <div
              aria-hidden="true"
              className="grid w-6 gap-[var(--gap)] font-mono text-[0.625rem] leading-none text-dim"
              style={{ gridTemplateRows: "repeat(7, var(--cell))" }}
            >
              {[1, 3, 5].map((row) => (
                <span key={row} style={{ gridRow: row + 1 }} className="self-center">
                  {WEEKDAY[row as keyof typeof WEEKDAY]}
                </span>
              ))}
            </div>

            <div
              role="img"
              aria-label={`${data.total.toLocaleString("en")} GitHub contributions in the last year, active on ${data.activeDays} of ${data.days.length} days`}
              className="grid gap-[var(--gap)]"
              style={{
                gridTemplateColumns: `repeat(${data.weeks}, var(--cell))`,
                gridTemplateRows: "repeat(7, var(--cell))",
              }}
            >
              {data.days.map((day) => (
                <span
                  key={day.date}
                  className="contrib-day"
                  data-tip={day.label}
                  style={{
                    gridRow: day.row + 1,
                    gridColumn: day.col + 1,
                    backgroundColor: LEVEL[day.level] ?? LEVEL[0],
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2 font-mono text-2xs uppercase tracking-[0.12em] text-dim">
        Less
        <span className="flex gap-[0.1875rem]">
          {LEVEL.map((background, index) => (
            <span
              key={background}
              className="size-[0.6875rem]"
              style={{ backgroundColor: LEVEL[index] }}
            />
          ))}
        </span>
        More
      </div>
    </div>
  );
}
