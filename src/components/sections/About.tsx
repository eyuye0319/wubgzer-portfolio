import { SectionHeading } from "@/components/ui/SectionHeading";
import { PERSON } from "@/lib/content";

export function About(): React.ReactNode {
  return (
    <section id="about" className="shell scroll-mt-24 py-16 md:py-24">
      <SectionHeading title="About" className="reveal" />

      <div className="mt-10 flex flex-col gap-8">
        <p className="measure text-lg leading-relaxed text-muted">{PERSON.bio}</p>

        <dl className="flex flex-col gap-4 border-t border-line pt-8">
          {PERSON.facts.map((fact) => (
            <div key={fact.label} className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <dt className="eyebrow w-24 shrink-0">{fact.label}</dt>
              <dd className="font-display text-base font-medium tracking-tight text-fg">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
