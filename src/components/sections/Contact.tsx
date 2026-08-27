import Link from "next/link";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { CopyField } from "@/components/ui/CopyField";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CONTACT, PERSON, SOCIALS } from "@/lib/content";

const SOCIAL_ICON = { GitHub: GitHubIcon, LinkedIn: LinkedInIcon } as const;

/**
 * No form. The one that used to live here validated four fields and then handed
 * off to `window.location.href = mailto:…`, which silently does nothing for
 * anyone reading mail in a browser tab — the highest-friction path to the least
 * reliable outcome. The copy rows below deliver the same address with one tap
 * and no failure mode.
 */
function SocialIcon({ label }: { label: string }): React.ReactNode {
  const Icon = SOCIAL_ICON[label as keyof typeof SOCIAL_ICON];
  return Icon ? <Icon className="size-4" /> : null;
}

export function Contact(): React.ReactNode {
  return (
    <section id="contact" className="shell scroll-mt-24 py-16 md:py-24">
      <SectionHeading title="Contact" className="reveal" />

      <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-20">
        <div className="min-w-0 lg:col-span-6">
          <p className="font-display text-3xl font-semibold leading-tight tracking-[-0.03em]">
            {CONTACT.lead}
          </p>
          <p className="measure mt-5 text-lg leading-relaxed text-muted">{CONTACT.body}</p>
        </div>

        <div className="flex min-w-0 flex-col gap-8 lg:col-span-6">
          <div className="flex flex-col border-t border-line">
            <CopyField label="Email" value={PERSON.email} href={`mailto:${PERSON.email}`} />
            <CopyField label="Phone" value={PERSON.phone} href={`tel:${PERSON.phoneHref}`} />
          </div>

          <ul className="flex flex-wrap gap-3">
            <li>
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 border border-border px-5 py-3 font-mono text-2xs uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:border-accent hover:text-accent active:bg-surface"
              >
                Resume
              </Link>
            </li>
            {SOCIALS.filter((social) => social.label !== "Email").map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 border border-border px-5 py-3 font-mono text-2xs uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:border-accent hover:text-accent active:bg-surface"
                >
                  <SocialIcon label={social.label} />
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
