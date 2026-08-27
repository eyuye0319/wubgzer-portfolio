import { SITE } from "@/lib/content";

/**
 * Decoration only, so it is hidden from assistive tech entirely — the real
 * content sits in the DOM underneath and is reachable from the first frame.
 * No "use client": the behaviour is CSS, and the session gate is the inline
 * script in the layout.
 */
export function Intro(): React.ReactNode {
  return (
    <div className="intro" aria-hidden="true">
      <div className="flex flex-col items-center gap-4">
        <span className="intro-word font-display font-expanded text-2xl font-bold tracking-[0.28em] text-fg md:text-3xl">
          {SITE.shortName}
        </span>
        <span className="intro-rule w-full" />
      </div>
    </div>
  );
}
