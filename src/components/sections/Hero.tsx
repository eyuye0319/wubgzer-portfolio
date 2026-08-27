import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { PERSON, SOCIALS } from "@/lib/content";

const SOCIAL_ICON = { GitHub: GitHubIcon, LinkedIn: LinkedInIcon } as const;

export function Hero(): React.ReactNode {
  return (
    <section id="top" className="shell pb-10 pt-28 md:pb-14 md:pt-36">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
        <div className="flex flex-col gap-6">
          {/* The name is the page's subject, so it is the h1. It used to appear
              only in the corner logo while the h1 carried a slogan. */}
          <h1 className="font-display font-expanded text-4xl tracking-[-0.04em]">{PERSON.name}</h1>

          <div className="flex flex-col gap-2">
            <ul className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-base text-muted">
              {PERSON.roles.map((role, index) => (
                <li key={role} className="flex items-baseline gap-3">
                  {role}
                  {index < PERSON.roles.length - 1 && (
                    <span aria-hidden="true" className="text-border">
                      ·
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <p className="font-mono text-2xs uppercase tracking-[0.14em] text-dim">
              {PERSON.location}
            </p>
          </div>

          <p className="measure mt-1 border-t border-line pt-6 font-display text-2xl font-normal leading-snug tracking-[-0.02em] text-fg">
            Building Intelligent Software for the Future
          </p>

          <div className="mt-1 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-3 bg-fg px-6 py-4 font-mono text-2xs uppercase tracking-[0.14em] text-void transition-colors duration-150 hover:bg-accent active:bg-accent-dim"
            >
              View work
              <ArrowRight
                aria-hidden="true"
                strokeWidth={2}
                className="size-4 transition-transform duration-150 ease-expo group-hover:translate-x-1"
              />
            </a>

            <Link
              href="/resume"
              className="inline-flex items-center gap-3 border border-border px-6 py-4 font-mono text-2xs uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:border-accent hover:text-accent active:bg-surface"
            >
              Resume
            </Link>

            <div className="flex gap-6 font-mono text-2xs uppercase tracking-[0.14em] text-dim">
              {SOCIALS.filter((social) => social.label !== "Email").map((social) => {
                const Icon = SOCIAL_ICON[social.label as keyof typeof SOCIAL_ICON];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 py-2 transition-colors duration-150 hover:text-accent"
                  >
                    {Icon && <Icon className="size-4" />}
                    {social.label}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Portrait belongs in the first screen. It was buried in About, which
            left the opening screen as pure text with no human presence. */}
        <div className="relative order-first aspect-4/5 w-32 shrink-0 overflow-hidden border border-line bg-surface sm:w-40 lg:order-none lg:w-64 xl:w-72">
          <Image
            src="/images/wubgzer.png"
            alt={`Portrait of ${PERSON.name}`}
            fill
            sizes="(min-width: 1280px) 18rem, (min-width: 1024px) 16rem, 10rem"
            priority
            className="object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}
