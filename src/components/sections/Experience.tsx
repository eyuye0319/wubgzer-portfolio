import { SectionHeading } from "@/components/ui/SectionHeading";
import { TIMELINE } from "@/lib/content";

export function Experience(): React.ReactNode {
  return (
    <section id="experience" className="shell scroll-mt-24 py-16 md:py-24">
      <SectionHeading title="Experience" className="reveal" />

      <ol className="relative mt-12">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-px bg-line md:left-[max(9rem,18%)]"
        />

        {TIMELINE.map((entry) => (
          <li key={entry.id} className="relative pb-12 pl-8 last:pb-0 md:pl-[max(11.5rem,22%)]">
            <span
              aria-hidden="true"
              className="absolute left-0 top-2 -ml-1 size-2 rounded-full bg-border md:left-[max(9rem,18%)]"
            />
            <p className="font-mono text-2xs uppercase tracking-[0.14em] text-dim md:absolute md:left-0 md:top-1 md:w-[max(8rem,16%)]">
              {entry.period}
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold tracking-tight md:mt-0">
              {entry.role}
            </h3>
            <p className="mt-1 text-sm text-dim">{entry.org}</p>
            <p className="measure mt-4 text-base leading-relaxed text-muted">{entry.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
