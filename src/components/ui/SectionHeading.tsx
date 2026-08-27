import { cn } from "@/lib/cn";

type Props = { title: string; className?: string };

/**
 * Just the title. The boxed icon and trailing rule that used to sit here made
 * all six sections open identically, which read as a template; the number that
 * replaced them collided with the work index numbering underneath.
 */
export function SectionHeading({ title, className }: Props): React.ReactNode {
  return (
    <h2 className={cn("font-display font-expanded text-3xl tracking-[-0.035em]", className)}>
      {title}
    </h2>
  );
}
