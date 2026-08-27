"use client";

import { useEffect, useState } from "react";
import { PERSON } from "@/lib/content";

/**
 * Renders nothing until mounted. A server-rendered clock hydrates wrong by
 * definition — the two sides are computed at different instants.
 */
export function LocalTime({ className }: { className?: string }): React.ReactNode {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: PERSON.timezone,
      }).format(new Date());

    setTime(format());
    const id = window.setInterval(() => setTime(format()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  return time ? <span className={className}>{time} EAT</span> : null;
}
