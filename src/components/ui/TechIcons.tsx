import { cn } from "@/lib/cn";

type Props = { name: string; className?: string };

/**
 * Maps a skill name to its mask class in tech-icons.css, where the path data
 * lives. See that file for why the marks are not inline SVG.
 */
const SLUG: Record<string, string> = {
  Android: "android",
  Bootstrap: "bootstrap",
  CSS: "css",
  Express: "express",
  FastAPI: "fastapi",
  HTML: "html",
  Java: "java",
  JavaScript: "javascript",
  MySQL: "mysql",
  "Node.js": "node-js",
  PHP: "php",
  PostgreSQL: "postgresql",
  PyTorch: "pytorch",
  Python: "python",
  React: "react",
  Redis: "redis",
  SQLite: "sqlite",
  "Scikit-learn": "scikit-learn",
  "Spring Boot": "spring-boot",
  "Tailwind CSS": "tailwind-css",
  TensorFlow: "tensorflow",
  TypeScript: "typescript",
};

/**
 * Reinforcement Learning is a concept, and MobSF, Frida and Scapy have no
 * widely-recognised mark. A generic glyph next to a specific tool name reads as
 * a mistake, so those fall back to initials in the same footprint and the same
 * colour — identical dimensions are what make the mixture look deliberate.
 */
function initials(name: string): string {
  return name
    .split(/[\s.-]+/)
    .slice(0, 2)
    .map((word) => word[0] ?? "")
    .join("")
    .toUpperCase();
}

export function TechIcon({ name, className }: Props): React.ReactNode {
  const slug = SLUG[name];

  if (!slug) {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "grid place-items-center border border-current font-mono text-[0.5rem] leading-none opacity-70",
          className,
        )}
      >
        {initials(name)}
      </span>
    );
  }

  return <span aria-hidden="true" className={cn("tech-icon", `ti-${slug}`, className)} />;
}
