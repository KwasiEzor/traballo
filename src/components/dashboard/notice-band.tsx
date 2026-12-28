import * as React from "react";
import { cn } from "@/lib/utils";

/** Yellow strip for the one thing to deal with now, with its buttons. */
export function NoticeBand({
  title,
  children,
  actions,
  soft = false,
  className,
}: {
  title?: React.ReactNode;
  children?: React.ReactNode;
  actions?: React.ReactNode;
  /** Pale yellow, for a gentler nudge. */
  soft?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-x-6 gap-y-4 rounded-2xl px-6 py-5",
        soft ? "bg-helmet-subtle text-foreground" : "bg-helmet text-helmet-foreground",
        className
      )}
    >
      <div className="min-w-0 max-w-[44rem]">
        {title && (
          <p className="font-display text-2xl font-bold leading-tight tracking-tight">{title}</p>
        )}
        {children && <div className={cn("text-base leading-normal", title && "mt-1")}>{children}</div>}
      </div>
      {actions && <div className="flex flex-wrap gap-2.5">{actions}</div>}
    </div>
  );
}
