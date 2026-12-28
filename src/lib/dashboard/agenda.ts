/**
 * Calendar maths for the home screen and the week view. Pure and
 * dependency-free (apart from Paris time), so it runs on both sides.
 */
import { addDays, parisDate, parisTime } from "@/lib/time";
import { formatDate } from "@/lib/utils";

export type TimedEvent = { id: string; startTime: Date; endTime: Date };

/** Monday (`YYYY-MM-DD`) of the week holding this calendar day. */
export function mondayOf(date: string): string {
  const day = (new Date(`${date}T00:00:00Z`).getUTCDay() + 6) % 7;
  return addDays(date, -day);
}

/** Monday asked for in the URL, or the current week when it makes no sense. */
export function parseWeek(value: string | undefined, today: string): string {
  if (value && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const d = new Date(`${value}T00:00:00Z`);
    if (!Number.isNaN(d.getTime())) return mondayOf(value);
  }
  return mondayOf(today);
}

/** « 9 h », « 13 h 30 ». */
export function hourLabel(d: Date): string {
  const [h, m] = parisTime(d).split(":");
  return m === "00" ? `${Number(h)}\u00a0h` : `${Number(h)}\u00a0h\u00a0${m}`;
}

export const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** « Aujourd'hui », « Demain », « Jeudi 14 janvier ». */
export function dayLabel(date: string, today: string): string {
  if (date === today) return "Aujourd'hui";
  if (date === addDays(today, 1)) return "Demain";
  return capitalize(formatDate(date, { weekday: "long", day: "numeric", month: "long" }));
}

function minutes(d: Date): number {
  const [h, m] = parisTime(d).split(":").map(Number);
  return h * 60 + m;
}

/** End of the event in minutes, on the day it starts (midnight at most). */
function endMinutes(e: TimedEvent): number {
  return parisDate(e.endTime) === parisDate(e.startTime) ? minutes(e.endTime) : 24 * 60;
}

/** Hours to draw: 8 h to 18 h, wider when a job falls outside. */
export function hourRange(events: TimedEvent[]): { from: number; to: number } {
  let from = 8;
  let to = 18;
  for (const e of events) {
    from = Math.min(from, Math.floor(minutes(e.startTime) / 60));
    to = Math.max(to, Math.ceil(endMinutes(e) / 60));
  }
  return { from, to };
}

export type Block<E> = E & {
  /** Minutes below the first drawn hour. */
  top: number;
  height: number;
  lane: number;
  lanes: number;
};

/** Position a day's events, side by side where they overlap. */
export function layoutDay<E extends TimedEvent>(events: E[], fromHour: number): Block<E>[] {
  const sorted = [...events].sort((a, b) => a.startTime.getTime() - b.startTime.getTime());
  const out: Block<E>[] = [];
  let cluster: Block<E>[] = [];
  let laneEnds: number[] = [];

  const close = () => {
    for (const b of cluster) b.lanes = laneEnds.length;
    cluster = [];
    laneEnds = [];
  };

  for (const e of sorted) {
    const start = minutes(e.startTime);
    const end = Math.max(endMinutes(e), start + 1);
    if (cluster.length && start >= Math.max(...laneEnds)) close();
    const free = laneEnds.findIndex((t) => t <= start);
    const lane = free === -1 ? laneEnds.length : free;
    laneEnds[lane] = end;
    const block = { ...e, top: start - fromHour * 60, height: end - start, lane, lanes: 1 };
    cluster.push(block);
    out.push(block);
  }
  close();
  return out;
}

/** Turn-by-turn directions, opened by the phone's map app. */
export function mapsUrl(address: string | null | undefined): string | null {
  const clean = address?.trim().replace(/\s*\n+\s*/g, ", ");
  if (!clean) return null;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(clean)}`;
}

export function telHref(phone: string | null | undefined): string | null {
  // « +32 (0)470 » : the bracketed zero is not dialled.
  const digits = phone?.replace(/(\+\d+\s*)\(0\)/, "$1").replace(/[^\d+]/g, "");
  return digits ? `tel:${digits}` : null;
}
