import { Suspense } from "react";
import { Contributions } from "@/components/sections/Contributions";
import { LocalTime } from "@/components/ui/LocalTime";
import { CURRENT_ROLE, PERSON, SOCIALS } from "@/lib/content";

const GITHUB_HANDLE = SOCIALS.find((social) => social.label === "GitHub")?.handle ?? "";

/**
 * The first screen used to be a name, four job titles, a slogan and a button —
 * nothing a stranger could check. This band is the evidence strip: what is being
 * worked on right now, one verifiable number, where, and a year of commit
 * history.
 *
 * The grid is one surface with hairline gaps showing the `line` token through,
 * rather than six bordered cards. The site's chassis is rules and hairlines, and
 * separate cards here would rebuild exactly the repeated panel that
 * `refactor(sections): break the repeated chassis` removed.
 */
export function Glance(): React.ReactNode {
  return (
    <section aria-label="At a glance" className="shell pb-16 md:pb-20">
      <div className="grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-4">
        <div className="col-span-2 flex flex-col justify-between gap-6 bg-void p-6">
          <h2 className="eyebrow">Currently</h2>
          <div className="flex flex-col gap-1.5">
            <p className="font-display text-xl font-semibold tracking-tight text-fg">
              {CURRENT_ROLE.role}
            </p>
            <p className="text-sm text-muted">{CURRENT_ROLE.org}</p>
            {/* items-start, not items-center: this wraps to two lines on a phone,
                and centring drops the dot into the gap between them. */}
            <p className="mt-2 flex items-start gap-2 font-mono text-2xs uppercase tracking-[0.14em] text-accent-dim">
              <span
                aria-hidden="true"
                className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent"
              />
              Open to Software Engineering, AI and Security roles
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 bg-void p-6">
          <h2 className="eyebrow">CGPA</h2>
          <div className="flex flex-col gap-1.5">
            <p className="font-display font-expanded text-4xl tabular-nums tracking-[-0.04em] text-fg">
              {PERSON.cgpa}
              <span className="text-2xl text-dim">/{PERSON.cgpaScale}</span>
            </p>
            <p className="text-sm text-muted">BSc Software Engineering, ASTU</p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 bg-void p-6">
          <h2 className="eyebrow">Based in</h2>
          <div className="flex flex-col gap-1.5">
            <p className="font-display text-xl font-semibold tracking-tight text-fg">Addis Ababa</p>
            <p className="font-mono text-2xs uppercase tracking-[0.14em] text-dim">
              Ethiopia
              <span aria-hidden="true" className="px-2 text-border">
                ·
              </span>
              <LocalTime className="tabular-nums text-muted" />
            </p>
          </div>
        </div>

        <div className="col-span-2 bg-void p-6 md:col-span-4">
          {/* Fixed-height fallback: the calendar is revalidated hourly and static
              in production, but a cold ISR miss would otherwise shift the page
              under the visitor. */}
          <Suspense fallback={<div className="min-h-40" />}>
            <Contributions user={GITHUB_HANDLE} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
