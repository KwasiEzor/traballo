import { parisDate } from "@/lib/time";

/**
 * Figures and filters of the invoice list. Pure, no database.
 */

export const INVOICE_FILTERS = [
  { key: "toutes", label: "Toutes", statuses: null },
  { key: "a-encaisser", label: "À encaisser", statuses: ["sent", "viewed", "overdue"] },
  { key: "payees", label: "Payées", statuses: ["paid"] },
  { key: "brouillons", label: "Brouillons", statuses: ["draft"] },
] as const;

export type InvoiceFilter = (typeof INVOICE_FILTERS)[number];

type Row = { status: string; total: string; dueDate: string; paidAt: Date | null };

export function invoiceFilter(key: string | undefined): InvoiceFilter {
  return INVOICE_FILTERS.find((f) => f.key === key) ?? INVOICE_FILTERS[0];
}

export function isUnpaid(status: string): boolean {
  return ["sent", "viewed", "overdue"].includes(status);
}

export function matchesFilter(row: Pick<Row, "status">, filter: InvoiceFilter): boolean {
  return filter.statuses === null || (filter.statuses as readonly string[]).includes(row.status);
}

/** Past its due date and still unpaid, whether or not the nightly job flagged it. */
export function isLate(row: Pick<Row, "status" | "dueDate">, today: string): boolean {
  return isUnpaid(row.status) && row.dueDate < today;
}

export function invoiceTotals(rows: Row[], today: string) {
  const sum = (list: Row[]) => list.reduce((s, i) => s + Number(i.total), 0);
  const paid = rows.filter(
    (i) =>
      i.status === "paid" && i.paidAt && parisDate(i.paidAt).slice(0, 7) === today.slice(0, 7)
  );
  const unpaid = rows.filter((i) => isUnpaid(i.status));
  const late = unpaid.filter((i) => isLate(i, today));
  return {
    paid: sum(paid),
    paidCount: paid.length,
    unpaid: sum(unpaid),
    unpaidCount: unpaid.length,
    late: sum(late),
  };
}
