"use client";

import { useEffect, useState } from "react";

/**
 * Tracks which section owns the viewport. IntersectionObserver rather than a
 * scroll handler: no layout reads per frame.
 */
export function useActiveSection(ids: readonly string[]): string {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const ratios = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let best = "";
        let bestRatio = 0;
        for (const [id, ratio] of ratios) {
          if (ratio > bestRatio) {
            best = id;
            bestRatio = ratio;
          }
        }
        // The hero is not a nav target — nothing is current while it is in view.
        setActive(window.scrollY < window.innerHeight * 0.55 ? "" : best);
      },
      { threshold: [0, 0.15, 0.35, 0.6, 0.85], rootMargin: "-15% 0px -35% 0px" },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
