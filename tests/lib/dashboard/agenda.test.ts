import { describe, expect, it } from "vitest";
import {
  dayLabel,
  hourLabel,
  hourRange,
  layoutDay,
  mapsUrl,
  mondayOf,
  parseWeek,
  telHref,
} from "@/lib/dashboard/agenda";
import { parisWallTime } from "@/lib/time";

const at = (d: string, t: string) => parisWallTime(d, t);

describe("agenda helpers", () => {
  it("finds the Monday of a week, Sunday included", () => {
    expect(mondayOf("2027-01-12")).toBe("2027-01-11");
    expect(mondayOf("2027-01-11")).toBe("2027-01-11");
    expect(mondayOf("2027-01-17")).toBe("2027-01-11");
  });

  it("falls back to the current week on a bad ?semaine", () => {
    expect(parseWeek("2027-01-14", "2027-03-02")).toBe("2027-01-11");
    expect(parseWeek("n'importe", "2027-01-12")).toBe("2027-01-11");
    expect(parseWeek("2027-13-45", "2027-01-12")).toBe("2027-01-11");
    expect(parseWeek(undefined, "2027-01-12")).toBe("2027-01-11");
  });

  it("writes hours the French way, in Paris time", () => {
    expect(hourLabel(at("2027-01-12", "09:00"))).toBe("9\u00a0h");
    expect(hourLabel(at("2027-07-12", "13:05"))).toBe("13\u00a0h\u00a005");
  });

  it("names today and tomorrow", () => {
    expect(dayLabel("2027-01-12", "2027-01-12")).toBe("Aujourd'hui");
    expect(dayLabel("2027-01-13", "2027-01-12")).toBe("Demain");
    expect(dayLabel("2027-01-14", "2027-01-12")).toBe("Jeudi 14 janvier");
  });

  it("places an event from its hours", () => {
    const [b] = layoutDay(
      [{ id: "a", startTime: at("2027-01-12", "09:00"), endTime: at("2027-01-12", "10:30") }],
      8
    );
    expect(b).toMatchObject({ id: "a", top: 60, height: 90, lane: 0, lanes: 1 });
  });

  it("puts overlapping events side by side, and only those", () => {
    const blocks = layoutDay(
      [
        { id: "a", startTime: at("2027-01-12", "09:00"), endTime: at("2027-01-12", "11:00") },
        { id: "b", startTime: at("2027-01-12", "10:00"), endTime: at("2027-01-12", "12:00") },
        { id: "c", startTime: at("2027-01-12", "14:00"), endTime: at("2027-01-12", "15:00") },
      ],
      8
    );
    expect(blocks.map((b) => [b.id, b.lane, b.lanes])).toEqual([
      ["a", 0, 2],
      ["b", 1, 2],
      ["c", 0, 1],
    ]);
  });

  it("stretches the day for early and late jobs", () => {
    expect(hourRange([])).toEqual({ from: 8, to: 18 });
    expect(
      hourRange([
        { id: "a", startTime: at("2027-01-12", "06:30"), endTime: at("2027-01-12", "07:00") },
        { id: "b", startTime: at("2027-01-12", "18:00"), endTime: at("2027-01-12", "19:15") },
      ])
    ).toEqual({ from: 6, to: 20 });
  });

  it("builds map and phone links", () => {
    expect(mapsUrl("14 rue des Tilleuls\nCharleroi")).toBe(
      "https://www.google.com/maps/dir/?api=1&destination=14%20rue%20des%20Tilleuls%2C%20Charleroi"
    );
    expect(mapsUrl("  ")).toBeNull();
    expect(mapsUrl(null)).toBeNull();
    expect(telHref("+32 (0)470 55.50.12")).toBe("tel:+32470555012");
    expect(telHref("0470 55 50 12")).toBe("tel:0470555012");
    expect(telHref("")).toBeNull();
  });
});
