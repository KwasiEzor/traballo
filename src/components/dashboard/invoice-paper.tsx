import { formatDate, formatEUR } from "@/lib/utils";

export type PaperLine = {
  description: string;
  quantity: number;
  unitPrice: number;
  taxRate: number;
};

/**
 * The invoice as the client reads it. White paper in both themes. Used for the
 * live preview of the form and for the detail page.
 */
export function InvoicePaper({
  artisan,
  client,
  number,
  issueDate,
  dueDate,
  lines,
  subtotal,
  tax,
}: {
  artisan: { businessName: string; address?: string | null };
  client: { name: string; address?: string | null } | null;
  number: string;
  issueDate: string;
  dueDate: string;
  lines: PaperLine[];
  subtotal: number;
  tax: number;
}) {
  const date = (d: string) => (d ? formatDate(d) : "à préciser");
  const qty = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 });

  return (
    <div className="flex flex-col gap-6 rounded-lg bg-white p-6 text-[#1d1b18] shadow-lg sm:p-8">
      <div className="flex justify-between gap-4">
        <div className="min-w-0">
          <p className="text-lg font-bold">{artisan.businessName}</p>
          {artisan.address && (
            <p className="whitespace-pre-line text-[15px] text-[#615a50]">{artisan.address}</p>
          )}
        </div>
        <div className="shrink-0 text-right">
          <p className="font-bold">{number}</p>
          <p className="text-[15px] text-[#615a50]">{date(issueDate)}</p>
        </div>
      </div>

      <div className="text-[15px]">
        <p className="text-[#615a50]">Facturé à</p>
        <p className="font-bold">{client?.name ?? "Choisissez un client"}</p>
        {client?.address && <p className="whitespace-pre-line">{client.address}</p>}
      </div>

      <ul className="text-[15px]">
        {lines.map((l, i) => (
          <li key={i} className="flex justify-between gap-4 border-t border-[#e6ded0] py-3">
            <span className="min-w-0 break-words">
              {l.description || <span className="text-[#615a50]">Votre prestation</span>}
              <span className="block text-sm text-[#615a50]">
                {qty.format(l.quantity)} × {formatEUR(l.unitPrice)}, TVA {qty.format(l.taxRate)} %
              </span>
            </span>
            <span className="whitespace-nowrap tabular-nums">
              {formatEUR(l.quantity * l.unitPrice)}
            </span>
          </li>
        ))}
      </ul>

      <dl className="space-y-2">
        <div className="flex justify-between">
          <dt>Total HT</dt>
          <dd className="tabular-nums">{formatEUR(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt>TVA</dt>
          <dd className="tabular-nums">{formatEUR(tax)}</dd>
        </div>
        <div className="flex justify-between border-t-2 border-[#1d1b18] pt-2.5 font-display text-[1.375rem] font-bold">
          <dt>Total TTC</dt>
          <dd className="tabular-nums">{formatEUR(subtotal + tax)}</dd>
        </div>
      </dl>

      <p className="text-[15px] text-[#615a50]">À régler avant le {date(dueDate)}.</p>
    </div>
  );
}
