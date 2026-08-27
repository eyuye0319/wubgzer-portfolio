import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/TechIcons";
import { SKILL_GROUPS } from "@/lib/content";

/**
 * Was three rows on a 3/9 column split, which left the right three-quarters of
 * each row holding four words — the emptiest block on the page, directly under
 * About's identical hairline label/value chassis.
 *
 * Four columns instead, one per group. Nothing here is a link, so nothing may
 * suggest navigation: no arrow, no underline, no pointer cursor. The hover lift
 * is tactile feedback on a tile, and the `hover` custom variant in globals.css
 * already gates it off touch devices so it cannot stick on tap.
 */
export function Skills(): React.ReactNode {
  return (
    <section id="skills" className="shell scroll-mt-24 py-16 md:py-24">
      <SectionHeading title="Skills" className="reveal" />

      <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {SKILL_GROUPS.map((group) => (
          <section key={group.id} aria-labelledby={`skills-${group.id}`}>
            <h3 id={`skills-${group.id}`} className="eyebrow border-b border-line pb-3 text-muted">
              {group.title}
            </h3>

            <ul className="mt-1 flex flex-col">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 border-b border-line py-3 text-dim transition-[color,transform,border-color] duration-150 ease-expo hover:-translate-y-0.5 hover:border-border hover:text-fg"
                >
                  <TechIcon name={item} className="size-5 shrink-0" />
                  <span className="font-mono text-sm tracking-tight">{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
