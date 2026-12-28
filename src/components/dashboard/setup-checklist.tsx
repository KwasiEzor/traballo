import Link from "next/link";
import type { SetupStep } from "@/lib/dashboard/chrome";

/**
 * Onboarding nudge shown in the sidebar until every step is done. Only what
 * is left to do is listed, so the card stays short. Plain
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
        {steps.filter((s) => !s.done).map((s) => (
          <li key={s.key}>
            <Link
              href={s.href}
              onClick={onNavigate}
              className="flex min-h-10 items-center gap-2 rounded-md px-1 py-1.5 text-[15px] leading-tight text-foreground transition-colors hover:bg-sidebar-accent/50"
            >
              <span
                aria-hidden="true"
                className="size-5 shrink-0 rounded-full border-2 border-input"
              />
              {s.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
