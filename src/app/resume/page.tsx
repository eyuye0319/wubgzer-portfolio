import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  CASE_STUDIES,
  CERTIFICATIONS,
  LEAD_PROJECT,
  PERSON,
  PROJECTS,
  SITE,
  SKILL_GROUPS,
  SOCIALS,
  TIMELINE,
} from "@/lib/content";
import { PrintButton } from "./PrintButton";
import "./print.css";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${PERSON.name} — ${SITE.role} in ${PERSON.location}.`,
  alternates: { canonical: "/resume" },
  openGraph: { title: `${PERSON.name} — Resume`, url: "/resume" },
};

const WORK = TIMELINE.filter((entry) => entry.kind === "work");
const EDUCATION = TIMELINE.filter((entry) => entry.kind === "education");

/** The featured projects in page order, then the research project. */
const SELECTED = [...PROJECTS, LEAD_PROJECT];
const STUDY_SLUGS = new Set(CASE_STUDIES.map((study) => study.slug));

function bare(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}): React.ReactNode {
  return (
    <section className="mt-10">
      <h2 className="eyebrow border-b border-line pb-2 text-muted">{title}</h2>
      {children}
    </section>
  );
}

export default function ResumePage() {
  return (
    <div className="shell resume max-w-4xl pb-24 pt-28 md:pt-32">
      <Link
        href="/"
        className="no-print group inline-flex items-center gap-3 py-2 font-mono text-2xs uppercase tracking-[0.14em] text-dim transition-colors duration-150 hover:text-accent"
      >
        <ArrowLeft
          aria-hidden="true"
          strokeWidth={2}
          className="size-4 transition-transform duration-150 ease-expo group-hover:-translate-x-1"
        />
        Back to portfolio
      </Link>

      <header className="mt-8 flex flex-col gap-5 border-b border-line pb-8">
        <div className="flex flex-col gap-2">
          <h1 className="font-display font-expanded text-4xl tracking-[-0.04em]">{PERSON.name}</h1>
          <p className="font-mono text-2xs uppercase tracking-[0.14em] text-dim">
            {PERSON.roles.join(" · ")}
          </p>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-muted">
          <li>{PERSON.location}</li>
          <li>
            <a href={`mailto:${PERSON.email}`} className="hover:text-accent">
              {PERSON.email}
            </a>
          </li>
          <li>
            <a href={`tel:${PERSON.phoneHref}`} className="hover:text-accent">
              {PERSON.phone}
            </a>
          </li>
          <li>
            <a href={SITE.url} className="hover:text-accent" data-print-url={bare(SITE.url)}>
              Portfolio
            </a>
          </li>
          {SOCIALS.filter((social) => social.label !== "Email").map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                className="hover:text-accent"
                data-print-url={bare(social.href)}
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="measure text-base leading-relaxed text-muted">{PERSON.bio}</p>
      </header>

      <Section title="Experience">
        <ol className="flex flex-col">
          {WORK.map((entry) => (
            <li key={entry.id} className="border-b border-line py-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-display text-lg font-semibold tracking-tight">{entry.role}</h3>
                <p className="font-mono text-2xs uppercase tracking-[0.14em] text-dim">
                  {entry.period}
                </p>
              </div>
              <p className="mt-1 text-sm text-dim">{entry.org}</p>
              <p className="measure mt-3 text-sm leading-relaxed text-muted">{entry.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Selected projects">
        <ul className="flex flex-col">
          {SELECTED.map((project) => (
            <li key={project.slug} className="border-b border-line py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-display text-base font-semibold tracking-tight">
                  {STUDY_SLUGS.has(project.slug) ? (
                    <Link
                      href={`/work/${project.slug}`}
                      className="hover:text-accent"
                      data-print-url={`${bare(SITE.url)}/work/${project.slug}`}
                    >
                      {project.title}
                    </Link>
                  ) : (
                    project.title
                  )}
                </h3>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="font-mono text-2xs uppercase tracking-[0.14em] text-accent-dim hover:text-accent"
                    data-print-url={bare(project.live)}
                  >
                    Live
                  </a>
                )}
              </div>
              <p className="measure mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
              <p className="mt-2 font-mono text-2xs uppercase tracking-[0.1em] text-dim">
                {project.tech.join(" · ")}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Education">
        <ol className="flex flex-col">
          {EDUCATION.map((entry) => (
            <li key={entry.id} className="border-b border-line py-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-display text-lg font-semibold tracking-tight">{entry.role}</h3>
                <p className="font-mono text-2xs uppercase tracking-[0.14em] text-dim">
                  {entry.period}
                </p>
              </div>
              <p className="mt-1 text-sm text-dim">{entry.org}</p>
              <p className="measure mt-3 text-sm leading-relaxed text-muted">{entry.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Certifications">
        <ol className="flex flex-col">
          {CERTIFICATIONS.map((cert) => (
            <li key={cert.id} className="border-b border-line py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-display text-base font-semibold tracking-tight">
                  {cert.title}
                </h3>
                <p className="font-mono text-2xs uppercase tracking-[0.14em] text-dim">
                  {cert.date}
                </p>
              </div>
              <p className="mt-1 text-sm text-dim">{cert.issuer}</p>
              <p className="measure mt-2 text-sm leading-relaxed text-muted">{cert.detail}</p>
              <div className="mt-2 flex flex-wrap gap-x-5 font-mono text-2xs uppercase tracking-[0.14em]">
                <a
                  href={cert.file}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-accent-dim hover:text-accent"
                  data-print-url={`${bare(SITE.url)}${cert.file}`}
                >
                  Certificate
                </a>
                {cert.verify && (
                  <a
                    href={cert.verify}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-accent-dim hover:text-accent"
                  >
                    Verify
                  </a>
                )}
                {cert.slug && STUDY_SLUGS.has(cert.slug) && (
                  <Link href={`/work/${cert.slug}`} className="text-accent-dim hover:text-accent">
                    Case study
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Skills">
        <dl className="mt-2 flex flex-col">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="grid gap-x-6 gap-y-1 border-b border-line py-4 md:grid-cols-12"
            >
              <dt className="font-display text-sm font-semibold tracking-tight md:col-span-3">
                {group.title}
              </dt>
              <dd className="font-mono text-sm text-muted md:col-span-9">
                {group.items.join(" · ")}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <div className="mt-10 flex flex-wrap gap-3">
        <PrintButton />
        <a
          href={`mailto:${PERSON.email}`}
          className="no-print inline-flex items-center gap-3 border border-border px-6 py-4 font-mono text-2xs uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:border-accent hover:text-accent active:bg-surface"
        >
          Get in touch
        </a>
      </div>
    </div>
  );
}
