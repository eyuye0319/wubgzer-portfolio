"use client";

import { RotateCcw } from "lucide-react";
import { useEffect } from "react";
import { PERSON } from "@/lib/content";

/**
 * Route-level error boundary. Without this the framework default renders, which
 * looks nothing like the site and reads as a broken deploy.
 */
export default function ErrorBoundary({ error, reset }: { error: Error; reset: () => void }) {
  // No error tracker is wired up in this project yet, so the console is the
  // only place a production failure would otherwise surface.
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="shell flex min-h-[100svh] flex-col justify-center gap-10 py-24">
      <div className="flex flex-col gap-5">
        <span className="eyebrow text-danger">Something broke</span>
        <h1 className="font-display font-expanded text-4xl font-bold tracking-[-0.045em]">
          This page failed to load
        </h1>
        <p className="measure-tight text-lg leading-relaxed text-muted">
          The error is on this end, not yours. Try again — and if it keeps happening, the fastest
          route is a direct email.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={reset}
          className="group inline-flex items-center gap-3 bg-fg px-6 py-4 font-mono text-2xs uppercase tracking-[0.14em] text-void transition-colors duration-150 hover:bg-accent active:bg-accent-dim"
        >
          <RotateCcw
            aria-hidden="true"
            strokeWidth={2}
            className="size-4 transition-transform duration-150 ease-expo group-hover:-rotate-45"
          />
          Try again
        </button>
        <a
          href={`mailto:${PERSON.email}`}
          className="inline-flex items-center gap-3 border border-border px-6 py-4 font-mono text-2xs uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:border-accent hover:text-accent active:bg-surface"
        >
          Email {PERSON.shortName}
        </a>
      </div>
    </div>
  );
}
