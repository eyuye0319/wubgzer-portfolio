import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PERSON, SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="shell flex min-h-[100svh] flex-col justify-center gap-10 py-24">
      <div className="flex flex-col gap-5">
        <span className="eyebrow">Error 404</span>
        <h1 className="font-display font-expanded text-4xl font-bold tracking-[-0.045em]">
          This page doesn&apos;t exist
        </h1>
        <p className="measure-tight text-lg leading-relaxed text-muted">
          The link may be out of date. Everything on {SITE.name}&apos;s portfolio lives on a single
          page — head back and pick a section.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/"
          className="group inline-flex items-center gap-3 bg-fg px-6 py-4 font-mono text-2xs uppercase tracking-[0.14em] text-void transition-colors duration-150 hover:bg-accent active:bg-accent-dim"
        >
          <ArrowLeft
            aria-hidden="true"
            strokeWidth={2}
            className="size-4 transition-transform duration-150 ease-expo group-hover:-translate-x-1"
          />
          Back to portfolio
        </Link>
        <a
          href={`mailto:${PERSON.email}`}
          className="inline-flex items-center gap-3 border border-border px-6 py-4 font-mono text-2xs uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:border-accent hover:text-accent active:bg-surface"
        >
          Get in touch
        </a>
      </div>
    </div>
  );
}
