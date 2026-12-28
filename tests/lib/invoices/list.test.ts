import { describe, expect, it } from "vitest";
import { invoiceFilter, invoiceTotals, isLate, matchesFilter } from "@/lib/invoices/list";

const TODAY = "2027-01-12";
const row = (over: object) => ({
  status: "sent",
  total: "100.00",
  dueDate: "2027-02-01",
  paidAt: null as Date | null,
  ...over,
});

describe("invoice list", () => {
  it("counts only this month's payments, in Paris time", () => {
    const t = invoiceTotals(
      [
        row({ status: "paid", paidAt: new Date("2027-01-05T10:00:00Z") }),
        // 31 Dec 23:30 UTC = 1 Jan 00:30 in Paris.
        row({ status: "paid", total: "50.00", paidAt: new Date("2026-12-31T23:30:00Z") }),
        row({ status: "paid", paidAt: new Date("2026-12-20T10:00:00Z") }),
      ],
      TODAY
    );
    expect(t).toMatchObject({ paid: 150, paidCount: 2, unpaid: 0 });
  });

  it("adds up what is still owed and what is late", () => {
    const t = invoiceTotals(
      [
        row({}),
        row({ status: "overdue", total: "40.50", dueDate: "2027-01-04" }),
        row({ status: "draft" }),
        row({ status: "cancelled", dueDate: "2027-01-01" }),
      ],
      TODAY
    );
    expect(t).toMatchObject({ unpaid: 140.5, unpaidCount: 2, late: 40.5 });
  });

  it("is not late on the due date itself", () => {
    expect(isLate(row({ dueDate: TODAY }), TODAY)).toBe(false);
    expect(isLate(row({ dueDate: "2027-01-11" }), TODAY)).toBe(true);
    expect(isLate(row({ status: "paid", dueDate: "2027-01-11" }), TODAY)).toBe(false);
  });

  it("filters, and shows everything for an unknown filter", () => {
    expect(matchesFilter({ status: "viewed" }, invoiceFilter("a-encaisser"))).toBe(true);
    expect(matchesFilter({ status: "draft" }, invoiceFilter("a-encaisser"))).toBe(false);
    expect(matchesFilter({ status: "cancelled" }, invoiceFilter("bidon"))).toBe(true);
  });
});
