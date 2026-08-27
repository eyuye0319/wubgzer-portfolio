export type ContributionDay = {
  readonly date: string;
  readonly level: number;
  readonly count: number;
  readonly label: string;
  readonly row: number;
  readonly col: number;
};

export type Contributions = {
  readonly days: readonly ContributionDay[];
  readonly total: number;
  readonly activeDays: number;
  readonly weeks: number;
};

const DAY =
  /<td[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*id="contribution-day-component-(\d+)-(\d+)"[^>]*data-level="(\d)"[^>]*>/g;
const TIP = /<tool-tip[^>]*for="contribution-day-component-(\d+-\d+)"[^>]*>([^<]*)<\/tool-tip>/g;
const TOTAL = /id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s+contributions/;

/**
 * Reads the public contribution calendar. This is GitHub's own page markup, not
 * a documented API — the GraphQL endpoint that returns this data needs a token,
 * and a portfolio should not carry a secret to render a chart. The tradeoff is
 * that a markup change breaks parsing, so every failure path returns null and
 * the section renders nothing rather than a broken or empty grid.
 *
 * Revalidated hourly, so the page stays static and GitHub sees one request an
 * hour rather than one per visitor.
 */
export async function getContributions(user: string): Promise<Contributions | null> {
  try {
    const response = await fetch(`https://github.com/users/${user}/contributions`, {
      headers: { "User-Agent": "wubgzer-portfolio" },
      next: { revalidate: 3_600 },
    });
    if (!response.ok) return null;

    const html = await response.text();

    const counts = new Map<string, number>();
    const labels = new Map<string, string>();
    for (const [, key, label] of html.matchAll(TIP)) {
      if (!key || !label) continue;
      const text = label.trim();
      const found = text.match(/^([\d,]+)\s+contribution/);
      counts.set(key, found?.[1] ? Number(found[1].replaceAll(",", "")) : 0);
      labels.set(key, text.replace(/\.$/, ""));
    }

    const days: ContributionDay[] = [];
    for (const [, date, row, col, level] of html.matchAll(DAY)) {
      if (!date || !row || !col || !level) continue;
      days.push({
        date,
        level: Number(level),
        count: counts.get(`${row}-${col}`) ?? 0,
        label: labels.get(`${row}-${col}`) ?? "",
        row: Number(row),
        col: Number(col),
      });
    }
    if (days.length === 0) return null;

    // GitHub's own headline is the figure shown on her profile, and it runs a
    // little ahead of the sum of the rendered cells. Quote theirs so the two
    // never disagree; fall back to the sum only if the heading moves.
    const headline = html.match(TOTAL);

    return {
      days,
      total: headline?.[1]
        ? Number(headline[1].replaceAll(",", ""))
        : days.reduce((sum, day) => sum + day.count, 0),
      activeDays: days.filter((day) => day.count > 0).length,
      weeks: Math.max(...days.map((day) => day.col)) + 1,
    };
  } catch {
    return null;
  }
}
