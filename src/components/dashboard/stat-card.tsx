import * as React from "react";
import { cn } from "@/lib/utils";

/** One figure, big enough to read at arm's length. */
export function StatCard({
  label,
  value,
  hint,
  tone = "muted",
}: {
  label: string;
  value: React.ReactNode;
  hint?: string;
  tone?: "muted" | "alert";
}) {
  return (
    <div className="rounded-2xl bg-card px-6 py-5 text-card-foreground">
      <p className="text-[15px] text-muted-foreground">{label}</p>
      <p className="mt-0.5 font-display text-[2rem] font-bold leading-tight tracking-tight tabular-nums">
        {value}
      </p>
      {hint && (
        <p
          className={cn(
            "mt-0.5 text-[15px]",
            tone === "alert" ? "font-medium text-destructive" : "text-muted-foreground"
          )}
        >
          {hint}
        </p>
      )}
    </div>
  );
}
