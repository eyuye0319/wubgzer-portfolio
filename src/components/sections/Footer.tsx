import { ArrowRight, ArrowUp, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { LocalTime } from "@/components/ui/LocalTime";
import { PERSON, SOCIALS } from "@/lib/content";

const FOOTER_ICON = { GitHub: GitHubIcon, LinkedIn: LinkedInIcon, Email: Mail } as const;

export function Footer(): React.ReactNode {
  return (
    <footer className="border-t border-line pt-16 md:pt-24">
      <div className="shell flex flex-col gap-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-4">
            <a
              href={`mailto:${PERSON.email}`}
              className="group inline-flex max-w-full flex-wrap items-center gap-3 break-all font-display font-expanded text-2xl font-bold tracking-[-0.03em] transition-colors duration-150 hover:text-accent md:text-3xl"
            >
              {PERSON.email}
              <ArrowRight
                aria-hidden="true"
                strokeWidth={2}
                className="size-5 shrink-0 text-accent transition-transform duration-150 ease-expo group-hover:translate-x-1.5"
              />
            </a>
          </div>

          <ul className="flex flex-wrap gap-5 font-mono text-2xs uppercase tracking-[0.14em] text-dim">
            {SOCIALS.map((social) => {
              const Icon = FOOTER_ICON[social.label as keyof typeof FOOTER_ICON];
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 py-2 transition-colors duration-150 hover:text-accent"
                  >
                    {Icon && <Icon aria-hidden="true" strokeWidth={2} className="size-4" />}
                    {social.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex flex-col gap-4 border-t border-line py-8 font-mono text-2xs uppercase tracking-[0.12em] text-dim sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 {PERSON.name}</span>
          <LocalTime className="tabular-nums text-muted" />
          <a
            href="/#top"
            className="inline-flex items-center gap-2 py-2 transition-colors duration-150 hover:text-accent"
          >
            Back to top
            <ArrowUp aria-hidden="true" strokeWidth={2} className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
