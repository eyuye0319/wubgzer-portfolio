"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import { NAV, PERSON, SITE } from "@/lib/content";
import { useActiveSection } from "@/lib/useActiveSection";

const IDS = NAV.map((item) => item.id);

export function Nav(): React.ReactNode {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const active = useActiveSection(IDS);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-60 px-4 pt-4 md:px-6 md:pt-5">
        <div className="glass-clear mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-6 rounded-full pl-6 pr-2 md:h-16 md:pl-7 md:pr-3">
          <a
            href="/#top"
            className="font-display font-expanded text-sm font-bold tracking-[0.2em] text-fg transition-colors duration-150 hover:text-accent"
          >
            {SITE.shortName}
          </a>

          <nav aria-label="Sections" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {NAV.map((item) => {
                const current = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`/#${item.id}`}
                      aria-current={current ? "true" : undefined}
                      className={cn(
                        "flex items-center gap-2 rounded-full px-3.5 py-2 font-mono text-2xs uppercase tracking-[0.14em] transition-colors duration-150",
                        current
                          ? "bg-fg/10 text-fg"
                          : "text-dim hover:bg-fg/5 hover:text-muted active:bg-fg/10",
                      )}
                    >
                      {current && (
                        <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                      )}
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/resume"
              className="hidden h-10 shrink-0 items-center rounded-full px-4 font-mono text-2xs uppercase tracking-[0.14em] text-dim transition-colors duration-150 hover:text-fg sm:inline-flex"
            >
              Resume
            </Link>
            <a
              href={`mailto:${PERSON.email}`}
              className="hidden h-10 shrink-0 items-center rounded-full bg-fg px-5 font-mono text-2xs uppercase tracking-[0.14em] text-void transition-colors duration-150 hover:bg-accent active:bg-accent-dim sm:inline-flex"
            >
              Get in touch
            </a>
            <button
              type="button"
              onClick={() => dialogRef.current?.showModal()}
              className="flex size-11 items-center justify-center rounded-full border border-border text-fg transition-colors duration-150 hover:border-accent active:bg-surface lg:hidden"
            >
              <span className="sr-only">Open menu</span>
              <Menu aria-hidden="true" strokeWidth={2} className="size-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Native <dialog>: focus trap, Esc, inertness of the page behind, and
          focus restore all come from the platform. The hand-rolled overlay
          this replaces trapped nothing and left the page behind reachable. */}
      <dialog
        ref={dialogRef}
        aria-label="Site navigation"
        className="fixed inset-0 h-full max-h-none w-full max-w-none bg-void text-fg backdrop:bg-void/80"
      >
        <div className="shell flex h-full flex-col py-4">
          <div className="flex h-16 shrink-0 items-center justify-end md:h-20">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="flex size-11 items-center justify-center rounded-full border border-border text-fg transition-colors duration-150 hover:border-accent active:bg-surface"
            >
              <span className="sr-only">Close menu</span>
              <X aria-hidden="true" strokeWidth={2} className="size-5" />
            </button>
          </div>

          <nav aria-label="Sections" className="flex flex-1 flex-col justify-center">
            <ul>
              {NAV.map((item) => (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    onClick={() => dialogRef.current?.close()}
                    className="flex items-baseline gap-4 border-b border-line py-4"
                  >
                    <span className="font-mono text-2xs text-accent">{item.index}</span>
                    <span className="font-display font-expanded text-2xl font-bold">
                      {item.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-10 flex flex-col gap-4">
            <Link
              href="/resume"
              onClick={() => dialogRef.current?.close()}
              className="font-mono text-xs uppercase tracking-[0.14em] text-accent-dim"
            >
              Resume
            </Link>
            <a
              href={`mailto:${PERSON.email}`}
              onClick={() => dialogRef.current?.close()}
              className="font-mono text-xs text-muted underline decoration-border underline-offset-4"
            >
              {PERSON.email}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
