import Link from "next/link";
import { cn } from "@/lib/utils";

/** Row of filters kept in the URL. */
export function FilterPills({
  label,
  items,
  className,
}: {
  label: string;
  items: { label: string; href: string; active: boolean }[];
  className?: string;
}) {
  return (
    <nav aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {items.map((t) => (
        <Link
          key={t.label}
          href={t.href}
          scroll={false}
          aria-current={t.active ? "page" : undefined}
          className={cn(
            "inline-flex min-h-11 items-center rounded-full px-4.5 font-semibold transition-colors",
            t.active
              ? "bg-foreground text-background"
              : "bg-card text-foreground hover:bg-muted"
          )}
        >
          {t.label}
        </Link>
      ))}
    </nav>
  );
}
