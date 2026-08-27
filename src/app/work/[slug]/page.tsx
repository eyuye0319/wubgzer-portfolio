import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/sections/Footer";
import { CASE_STUDIES, PERSON } from "@/lib/content";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const study = CASE_STUDIES.find((entry) => entry.slug === slug);
  if (!study) return {};

  return {
    title: study.title,
    // The problem statement is the honest summary of the page. Trimmed to the
    // first sentence so it stays inside the 160-character guidance.
    description: `${study.problem.split(". ")[0]}.`,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: { title: study.title, url: `/work/${study.slug}` },
  };
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const study = CASE_STUDIES.find((entry) => entry.slug === slug);
  if (!study) notFound();

  return (
    <>
      <article className="shell pb-24 pt-28 md:pt-36">
        <Link
          href="/#work"
          className="group inline-flex items-center gap-3 py-2 font-mono text-2xs uppercase tracking-[0.14em] text-dim transition-colors duration-150 hover:text-accent"
        >
          <ArrowLeft
            aria-hidden="true"
            strokeWidth={2}
            className="size-4 transition-transform duration-150 ease-expo group-hover:-translate-x-1"
          />
          All work
        </Link>

        <header className="mt-10 flex flex-col gap-6">
          <p className="eyebrow">
            {study.role}
            <span aria-hidden="true" className="px-2 text-border">
              ·
            </span>
            {study.period}
          </p>

          <h1 className="font-display font-expanded text-4xl tracking-[-0.04em]">{study.title}</h1>

          <p className="measure border-t border-line pt-6 font-display text-2xl font-normal leading-snug tracking-[-0.02em] text-fg">
            {study.problem}
          </p>

          <ul className="flex flex-wrap gap-1.5">
            {study.stack.map((tool) => (
              <li
                key={tool}
                className="border border-line px-2 py-0.5 font-mono text-2xs uppercase tracking-[0.1em] text-dim"
              >
                {tool}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {study.repo && (
              <a
                href={study.repo}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 py-2 font-mono text-2xs uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:text-accent"
              >
                <ArrowUpRight aria-hidden="true" strokeWidth={2} className="size-4" />
                Source
              </a>
            )}
            {study.live && (
              <a
                href={study.live}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 py-2 font-mono text-2xs uppercase tracking-[0.14em] text-accent-dim transition-colors duration-150 hover:text-accent"
              >
                <ExternalLink aria-hidden="true" strokeWidth={2} className="size-4" />
                Live site
              </a>
            )}
          </div>
        </header>

        <section className="mt-20 flex flex-col gap-4">
          <h2 className="eyebrow text-muted">Approach</h2>
          <p className="measure text-lg leading-relaxed text-muted">{study.approach}</p>
        </section>

        <section className="mt-20">
          <h2 className="eyebrow text-muted">Decisions</h2>
          <ol className="mt-6 border-t border-line">
            {study.decisions.map((decision, index) => (
              <li
                key={decision.title}
                className="grid gap-x-8 gap-y-2 border-b border-line py-8 md:grid-cols-12"
              >
                <span className="font-mono text-2xs tabular-nums text-dim md:col-span-1">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-lg tracking-tight md:col-span-4">
                  {decision.title}
                </h3>
                <p className="text-base leading-relaxed text-muted md:col-span-7">
                  {decision.body}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-20 flex flex-col gap-4">
          <h2 className="eyebrow text-muted">Where it stands</h2>
          <p className="measure text-lg leading-relaxed text-muted">{study.outcome}</p>
        </section>

        <div className="mt-20 flex flex-wrap gap-3 border-t border-line pt-10">
          <Link
            href="/#work"
            className="group inline-flex items-center gap-3 bg-fg px-6 py-4 font-mono text-2xs uppercase tracking-[0.14em] text-void transition-colors duration-150 hover:bg-accent active:bg-accent-dim"
          >
            <ArrowLeft
              aria-hidden="true"
              strokeWidth={2}
              className="size-4 transition-transform duration-150 ease-expo group-hover:-translate-x-1"
            />
            All work
          </Link>
          <a
            href={`mailto:${PERSON.email}`}
            className="inline-flex items-center gap-3 border border-border px-6 py-4 font-mono text-2xs uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:border-accent hover:text-accent active:bg-surface"
          >
            Get in touch
          </a>
        </div>
      </article>

      <Footer />
    </>
  );
}
