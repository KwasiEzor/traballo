import Link from "next/link";
import { cn, formatDate } from "@/lib/utils";
import { capitalize, dayLabel, hourLabel, hourRange, layoutDay } from "@/lib/dashboard/agenda";
import { parisDate, parisTime } from "@/lib/time";

export type AgendaItem = {
  id: string;
  title: string;
  startTime: Date;
  endTime: Date;
  status: string;
  clientName: string | null;
};

const HOUR_PX = 56;

function tone(a: AgendaItem, now: Date): string {
  if (a.status === "cancelled") return "bg-muted text-muted-foreground line-through";
  if (a.status === "pending")
    return "bg-helmet-subtle text-foreground outline-2 -outline-offset-2 outline-dashed outline-warning-foreground/70";
  if (a.startTime <= now && now < a.endTime) return "bg-deep text-deep-foreground";
  if (a.status === "completed" || a.endTime <= now) return "bg-muted text-foreground";
  return "bg-primary-subtle text-foreground";
}

const STATUS: Record<string, string> = {
  pending: ", à confirmer",
  cancelled: ", annulé",
  completed: ", terminé",
};

/** Desktop week: one column per day, jobs placed at their real hours. */
export function WeekGrid({
  days,
  items,
  now,
}: {
  days: string[];
  items: AgendaItem[];
  now: Date;
}) {
  const today = parisDate(now);
  const { from, to } = hourRange(items);
  const hours = Array.from({ length: to - from }, (_, i) => from + i);
  const height = hours.length * HOUR_PX;
  const [h, m] = parisTime(now).split(":").map(Number);
  const nowTop = ((h * 60 + m - from * 60) / 60) * HOUR_PX;

  return (
    <div className="overflow-x-auto rounded-2xl bg-card px-4 pt-3 pb-4">
      <div
        className="grid min-w-[44rem]"
        style={{ gridTemplateColumns: `3.25rem repeat(${days.length}, minmax(0, 1fr))` }}
      >
        <span />
        {days.map((d) => (
          <h2
            key={d}
            className={cn(
              "px-2 pt-2 pb-3.5 font-sans text-[17px] font-bold tracking-normal",
              d === today && "text-primary"
            )}
          >
            {capitalize(formatDate(d, { weekday: "short", day: "numeric" }))}
          </h2>
        ))}

        <div aria-hidden="true" className="relative" style={{ height }}>
          {hours.map((hour, i) => (
            <span
              key={hour}
              className="absolute text-sm text-muted-foreground"
              style={{ top: i === 0 ? 0 : i * HOUR_PX - 10 }}
            >
              {hour} h
            </span>
          ))}
        </div>

        {days.map((d) => (
          <div
            key={d}
            className={cn(
              "relative border-l border-border",
              d === today && "bg-helmet-subtle/25"
            )}
            style={{ height }}
          >
            {hours.map((hour, i) => (
              <span
                key={hour}
                aria-hidden="true"
                className="absolute inset-x-0 border-t border-border/60"
                style={{ top: i * HOUR_PX }}
              />
            ))}
            <ul>
              {layoutDay(
                items.filter((a) => parisDate(a.startTime) === d),
                from
              ).map((b) => (
                <li
                  key={b.id}
                  className="absolute p-[2px]"
                  style={{
                    top: (b.top / 60) * HOUR_PX,
                    // Tall enough for a finger and a line of text.
                    height: Math.max((b.height / 60) * HOUR_PX, 34),
                    left: `${(b.lane / b.lanes) * 100}%`,
                    width: `${100 / b.lanes}%`,
                  }}
                >
                  <Link
                    href={`/dashboard/appointments/${b.id}`}
                    title={`${b.title}, ${hourLabel(b.startTime)} à ${hourLabel(b.endTime)}`}
                    className={cn(
                      "block h-full overflow-hidden rounded-md px-2.5 py-1.5 text-sm leading-tight transition-[filter] hover:brightness-95",
                      tone(b, now)
                    )}
                  >
                    <span className="block font-bold break-words">{b.title}</span>
                    <span className="block">
                      {hourLabel(b.startTime)}
                      {b.clientName && `, ${b.clientName}`}
                      <span className="sr-only">{STATUS[b.status]}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {d === today && nowTop >= 0 && nowTop <= height && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 border-t-2 border-destructive"
                style={{ top: nowTop }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Phone: the week as a list, empty days left out. */
export function WeekList({
  days,
  items,
  now,
}: {
  days: string[];
  items: AgendaItem[];
  now: Date;
}) {
  const today = parisDate(now);
  const filled = days
    .map((d) => ({ d, list: items.filter((a) => parisDate(a.startTime) === d) }))
    .filter((x) => x.list.length > 0);

  return (
    <div className="space-y-6">
      {filled.map(({ d, list }) => (
        <section key={d}>
          <h2 className="mb-2.5 text-xl font-bold">{dayLabel(d, today)}</h2>
          <ul className="space-y-2.5">
            {list.map((a) => (
              <li key={a.id}>
                <Link
                  href={`/dashboard/appointments/${a.id}`}
                  className={cn("flex gap-4 rounded-2xl px-5 py-4", tone(a, now))}
                >
                  <span className="w-[4.5rem] shrink-0 font-display text-xl font-bold">
                    {hourLabel(a.startTime)}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[17px] font-semibold">{a.title}</span>
                    <span className="block text-[15px]">
                      {a.clientName ?? `Jusqu'à ${hourLabel(a.endTime)}`}
                      {STATUS[a.status]}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
