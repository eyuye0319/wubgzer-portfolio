"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type Props = { label: string; value: string; href: string };

export function CopyField({ label, value, href }: Props): React.ReactNode {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast.success(`${label} copied`);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy — select the text instead");
    }
  };

  return (
    <div className="flex items-center justify-between gap-4 border-b border-line py-4">
      <div className="flex min-w-0 flex-col gap-1">
        <span className="eyebrow">{label}</span>
        <a
          href={href}
          className="truncate font-display text-base font-medium tracking-tight transition-colors duration-150 hover:text-accent"
        >
          {value}
        </a>
      </div>
      <button
        type="button"
        onClick={copy}
        className="flex size-11 shrink-0 items-center justify-center border border-border text-dim transition-colors duration-150 hover:border-accent hover:text-accent active:bg-surface"
      >
        <span className="sr-only">{`Copy ${label.toLowerCase()}`}</span>
        {copied ? (
          <Check aria-hidden="true" strokeWidth={2} className="size-4 text-success" />
        ) : (
          <Copy aria-hidden="true" strokeWidth={2} className="size-4" />
        )}
      </button>
    </div>
  );
}
