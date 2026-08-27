"use client";

import { Printer } from "lucide-react";

/**
 * The only interactive element on the page. Printing is also Ctrl/Cmd+P, but a
 * visitor here is usually after a PDF and should not have to know that.
 */
export function PrintButton(): React.ReactNode {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print group inline-flex items-center gap-3 bg-fg px-6 py-4 font-mono text-2xs uppercase tracking-[0.14em] text-void transition-colors duration-150 hover:bg-accent active:bg-accent-dim"
    >
      <Printer aria-hidden="true" strokeWidth={2} className="size-4" />
      Save as PDF
    </button>
  );
}
