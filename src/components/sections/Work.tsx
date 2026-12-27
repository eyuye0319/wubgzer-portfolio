import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ARCHIVE, CASE_STUDIES, LEAD_PROJECT, PROJECTS, SOCIALS } from "@/lib/content";

const GITHUB = SOCIALS.find((social) => social.label === "GitHub")?.href ?? "#";
const STUDY_SLUGS = new Set(CASE_STUDIES.map((study) => study.slug));

function Chip({ label }: { label: string }): React.ReactNode {
  return (
    <li className="border border-line px-2 py-0.5 font-mono text-2xs uppercase tracking-[0.1em] text-dim">
      {label}
    </li>
  );
}

function StudyLink({ slug }: { slug: string }): React.ReactNode {
  return (
    <Link
      href={`/work/${slug}`}
      className="inline-flex w-fit items-center gap-2 py-1 font-mono text-2xs uppercase tracking-[0.14em] text-accent-dim transition-colors duration-150 hover:text-accent"
    >
      Read the case study
      <ArrowRight aria-hidden="true" strokeWidth={2} className="size-4" />
    </Link>
  );
}

function LiveLink({ href, label }: { href: string; label: string }): React.ReactNode {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="inline-flex w-fit items-center gap-2 py-1 font-mono text-2xs uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:text-accent"
    >
      <ExternalLink aria-hidden="true" strokeWidth={2} className="size-4" />
      {label}
    </a>
  );
}

export function Work(): React.ReactNode {
  return (
    <section id="work" className="shell scroll-mt-28 pb-20 pt-12 md:pb-28 md:pt-16">
      <SectionHeading title="Work" className="reveal" />

      {/* Two columns, not three: these are real interface screenshots now, and a
          dashboard at 30vw is unreadable. */}
      <ul className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {PROJECTS.map((project) => {
          const hasStudy = STUDY_SLUGS.has(project.slug);
          return (
            <li key={project.slug} className="group flex min-w-0 flex-col">
              {project.image && (
                <span className="relative block aspect-16/10 w-full overflow-hidden border border-line bg-surface">
                  <Image
                    src={project.image}
                    alt={`${project.title} interface`}
                    fill
                    sizes="(min-width: 768px) 45vw, 90vw"
                    className="object-cover object-top transition-transform duration-500 ease-expo group-hover:scale-[1.02]"
                  />
                </span>
              )}

              <div className="mt-5 flex flex-1 flex-col gap-2.5">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-2xs tabular-nums text-dim transition-colors duration-150 group-hover:text-accent">
                    {project.index}
                  </span>
                  <h3 className="font-display text-xl tracking-tight">
                    {hasStudy ? (
                      <Link
                        href={`/work/${project.slug}`}
                        className="transition-colors duration-150 hover:text-accent"
                      >
                        {project.title}
                      </Link>
                    ) : project.live ? (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-baseline gap-1.5 transition-colors duration-150 hover:text-accent"
                      >
                        {project.title}
                        <ArrowUpRight
                          aria-hidden="true"
                          strokeWidth={2}
                          className="size-4 shrink-0 self-center text-dim transition-transform duration-150 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>
                    ) : project.repo ? (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-baseline gap-1.5 transition-colors duration-150 hover:text-accent"
                      >
                        {project.title}
                        <ArrowUpRight
                          aria-hidden="true"
                          strokeWidth={2}
                          className="size-4 shrink-0 self-center text-dim transition-transform duration-150 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-muted">{project.summary}</p>

                <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
                  {project.tech.map((tech) => (
                    <Chip key={tech} label={tech} />
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-x-6">
                  {hasStudy && <StudyLink slug={project.slug} />}
                  {project.live && <LiveLink href={project.live} label="Live site" />}
                  {/* No public deployment: point at the code instead of leaving the card without a link. */}
                  {!project.live && project.repo && <LiveLink href={project.repo} label="Source" />}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Research, not a product. There is no interface to capture, so it sits
          as a row after the grid instead of being forced into it behind a
          stand-in picture — which is what the stock photography here used to be. */}
      <article className="mt-14 grid gap-x-8 gap-y-4 border-y border-line py-8 md:grid-cols-12">
        <div className="flex items-baseline gap-3 md:col-span-4">
          <span className="font-mono text-2xs tabular-nums text-dim">{LEAD_PROJECT.index}</span>
          <h3 className="font-display text-2xl tracking-tight">
            <Link
              href={`/work/${LEAD_PROJECT.slug}`}
              className="transition-colors duration-150 hover:text-accent"
            >
              {LEAD_PROJECT.title}
            </Link>
          </h3>
        </div>

        <div className="flex flex-col gap-4 md:col-span-8">
          <p className="measure text-base leading-relaxed text-muted">{LEAD_PROJECT.summary}</p>
          <ul className="flex flex-wrap gap-1.5">
            {LEAD_PROJECT.tech.map((tech) => (
              <Chip key={tech} label={tech} />
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-x-6">
            <StudyLink slug={LEAD_PROJECT.slug} />
            {LEAD_PROJECT.repo && <LiveLink href={LEAD_PROJECT.repo} label="Source" />}
          </div>
        </div>
      </article>

      <h3 className="eyebrow mt-20 text-muted">Archive — public repositories</h3>
      <ol className="relative mt-6 border-t border-line">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-10 hidden w-px bg-line sm:block"
        />
        {ARCHIVE.map((entry) => (
          <li
            key={entry.name}
            className="group grid grid-cols-1 items-baseline gap-x-8 gap-y-2 border-b border-line py-5 sm:pl-20 md:grid-cols-12"
          >
            <span className="font-mono text-2xs tabular-nums text-dim transition-colors duration-150 group-hover:text-accent sm:absolute sm:left-0 sm:w-10 sm:text-right md:col-span-1">
              {entry.index}
            </span>
            <h4 className="md:col-span-4">
              {entry.slug ? (
                <Link
                  href={`/work/${entry.slug}`}
                  className="inline-flex items-baseline gap-1.5 font-display text-base tracking-tight transition-colors duration-150 hover:text-accent"
                >
                  {entry.name}
                  <ArrowRight
                    aria-hidden="true"
                    strokeWidth={2}
                    className="size-3.5 shrink-0 self-center text-dim transition-transform duration-150 ease-expo group-hover:translate-x-0.5"
                  />
                </Link>
              ) : (
                <a
                  href={entry.repo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-baseline gap-1.5 font-display text-base tracking-tight transition-colors duration-150 hover:text-accent"
                >
                  {entry.name}
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={2}
                    className="size-3.5 shrink-0 self-center text-dim transition-transform duration-150 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              )}
            </h4>
            <p className="text-sm leading-relaxed text-muted md:col-span-5">{entry.summary}</p>
            <div className="flex items-center gap-4 font-mono text-2xs uppercase tracking-[0.1em] md:col-span-2 md:justify-end">
              <span className="text-dim">{entry.language}</span>
              {entry.slug ? (
                <span className="text-accent-dim">Case study</span>
              ) : (
                entry.live && (
                  <a
                    href={entry.live}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 py-2 text-accent-dim transition-colors duration-150 hover:text-accent"
                  >
                    <ExternalLink aria-hidden="true" strokeWidth={2} className="size-3.5" />
                    Live
                  </a>
                )
              )}
            </div>
          </li>
        ))}
      </ol>

      <a
        href={GITHUB}
        target="_blank"
        rel="noreferrer noopener"
        className="group mt-8 inline-flex items-center gap-3 py-2 font-mono text-2xs uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:text-accent"
      >
        All repositories
        <ArrowRight
          aria-hidden="true"
          strokeWidth={2}
          className="size-4 transition-transform duration-150 ease-expo group-hover:translate-x-1"
        />
      </a>
    </section>
  );
}
