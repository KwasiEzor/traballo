import Link from "next/link";
import { Check } from "lucide-react";
import type { SetupStep } from "@/lib/dashboard/chrome";
import { cn } from "@/lib/utils";

/**
 * Onboarding nudge shown in the sidebar until every step is done. Plain
 * component so it works in the server aside and the client mobile drawer.
 */
export function SetupChecklist({
  steps,
  doneCount,
  total,
  onNavigate,
}: {
  steps: SetupStep[];
  doneCount: number;
  total: number;
  onNavigate?: () => void;
}) {
  const pct = Math.round((doneCount / total) * 100);

  return (
    <div className="rounded-2xl bg-card p-4">
      <div className="flex items-center justify-between">
        <p className="font-semibold text-foreground">
          Pour bien démarrer
        </p>
        <span className="text-sm font-medium text-muted-foreground">
          {doneCount}/{total}
        </span>
      </div>

      <div className="mt-2 h-2 overflow-hidden rounded-full bg-sidebar-border">
        <div
          className="h-full rounded-full bg-sidebar-primary transition-[width] duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>

      <ul className="mt-2">
        {steps.map((s) => (
          <li key={s.key}>
            <Link
              href={s.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-2 rounded-md min-h-10 px-1 py-1.5 text-[15px] leading-tight transition-colors",
                s.done
                  ? "text-muted-foreground"
                  : "text-foreground hover:bg-sidebar-accent/50"
              )}
            >
              <span
                className={cn(
                  "grid size-5 shrink-0 place-items-center rounded-full border",
                  s.done
                    ? "border-sidebar-primary bg-sidebar-primary text-sidebar-primary-foreground"
                    : "border-input"
                )}
              >
                {s.done && <Check className="size-3" strokeWidth={3} />}
              </span>
              <span className={cn(s.done && "line-through")}>{s.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
