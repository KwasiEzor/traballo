import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { and, desc, eq } from "drizzle-orm";
import { requireAuth } from "@/lib/auth";
import { withTenant } from "@/lib/db/tenant";
import { clients, invoices as invoicesTable } from "@/db/schema";
import {
  INVOICE_FILTERS,
  invoiceFilter,
  invoiceTotals,
  isLate,
  matchesFilter,
} from "@/lib/invoices/list";
import { daysOverdue } from "@/lib/invoices/reminders";
import { parisDate } from "@/lib/time";
import { cn, formatEUR, formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/dashboard/page-header";
import { EmptyState } from "@/components/dashboard/empty-state";
import { FilterPills } from "@/components/dashboard/filter-pills";
import { InvoiceStatusBadge } from "@/components/dashboard/status-badge";
import { NoticeBand } from "@/components/dashboard/notice-band";
import { MarkPaidButton, RemindInvoiceButton } from "@/components/dashboard/quick-actions";
import { StatCard } from "@/components/dashboard/stat-card";
import { UpgradeCard } from "@/components/dashboard/upgrade-cta";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

export const metadata: Metadata = { title: "Factures" };
export const dynamic = "force-dynamic";

const SHORT = { day: "numeric", month: "short" } as const;

export default async function InvoicesPage({
  searchParams,
}: {
  searchParams: Promise<{ filtre?: string }>;
}) {
  const { filtre } = await searchParams;
  const { tenantId, plan } = await requireAuth();
  const invoices = await withTenant(tenantId, (tx) =>
    tx
      .select({
        id: invoicesTable.id,
        invoiceNumber: invoicesTable.invoiceNumber,
        status: invoicesTable.status,
        issueDate: invoicesTable.issueDate,
        dueDate: invoicesTable.dueDate,
        total: invoicesTable.total,
        paidAt: invoicesTable.paidAt,
        createdAt: invoicesTable.createdAt,
        clientName: clients.name,
        clientEmail: clients.email,
      })
      .from(invoicesTable)
      .leftJoin(
        clients,
        and(eq(clients.id, invoicesTable.clientId), eq(clients.tenantId, tenantId))
      )
      .where(eq(invoicesTable.tenantId, tenantId))
      .orderBy(desc(invoicesTable.createdAt))
  );

  const today = parisDate();
  const totals = invoiceTotals(invoices, today);
  const filter = invoiceFilter(filtre);
  const shown = invoices
    .filter((i) => matchesFilter(i, filter))
    .map((i) => ({ ...i, late: isLate(i, today) }));
  const createdThisMonth = invoices.filter(
    (i) => parisDate(i.createdAt).slice(0, 7) === today.slice(0, 7)
  ).length;

  // The oldest debt first: that is the one to chase.
  const late = invoices
    .filter((i) => isLate(i, today))
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const worst = late[0];

  return (
    <>
      <PageHeader
        title="Factures"
        actions={
          <Button asChild>
            <Link href="/dashboard/invoices/new">
              <Plus className="size-5" /> Nouvelle facture
            </Link>
          </Button>
        }
      />

      {plan === "free" && createdThisMonth >= 7 && (
        <UpgradeCard
          plan={plan}
          reason={`${createdThisMonth} factures créées ce mois-ci sur 10. Avec Pro, elles sont illimitées et les relances partent toutes seules.`}
          className="mb-5"
        />
      )}

      {invoices.length === 0 ? (
        <EmptyState
          mascotPose="empty"
          title="Votre première facture vous attend"
          description="Choisissez un client, ajoutez vos lignes : le calcul de la TVA et le PDF se font tout seuls."
          action={
            <Button asChild size="lg">
              <Link href="/dashboard/invoices/new">Nouvelle facture</Link>
            </Button>
          }
        />
      ) : (
        <div className="space-y-5">
          {worst && (
            <NoticeBand
              title={`${worst.clientName ?? worst.invoiceNumber} vous doit ${formatEUR(worst.total)}`}
              actions={
                <>
                  {worst.clientEmail && (
                    <RemindInvoiceButton
                      invoice={worst}
                      className="bg-[#1d1b18] text-white hover:bg-[#1d1b18]/85"
                    >
                      Relancer maintenant
                    </RemindInvoiceButton>
                  )}
                  <MarkPaidButton
                    invoiceId={worst.id}
                    className="bg-white/55 text-[#1d1b18] hover:bg-white/75"
                  />
                </>
              }
            >
              <Link
                href={`/dashboard/invoices/${worst.id}`}
                className="underline underline-offset-4"
              >
                {worst.invoiceNumber}
              </Link>
              , en retard de {daysOverdue(worst.dueDate, today)} jour
              {daysOverdue(worst.dueDate, today) > 1 && "s"}.
              {late.length > 1 &&
                ` ${late.length - 1} autre${late.length > 2 ? "s" : ""} facture${late.length > 2 ? "s" : ""} en retard.`}
            </NoticeBand>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <StatCard
              label="Encaissé ce mois-ci"
              value={formatEUR(totals.paid)}
              hint={`${totals.paidCount} facture${totals.paidCount > 1 ? "s" : ""}`}
            />
            <StatCard
              label="Encore à recevoir"
              value={formatEUR(totals.unpaid)}
              hint={
                totals.late > 0
                  ? `dont ${formatEUR(totals.late)} en retard`
                  : `${totals.unpaidCount} facture${totals.unpaidCount > 1 ? "s" : ""}`
              }
              tone={totals.late > 0 ? "alert" : "muted"}
            />
          </div>

          <FilterPills
            label="Filtrer les factures"
            items={INVOICE_FILTERS.map((f) => ({
              label: f.label,
              href:
                f.key === "toutes"
                  ? "/dashboard/invoices"
                  : `/dashboard/invoices?filtre=${f.key}`,
              active: f.key === filter.key,
            }))}
          />

          {shown.length === 0 ? (
            <p className="rounded-2xl bg-card px-6 py-10 text-center text-muted-foreground">
              Aucune facture ici.
            </p>
          ) : (
            <>
              {/* Phone: one tappable row per invoice */}
              <ul className="divide-y divide-border rounded-2xl bg-card px-5 md:hidden">
                {shown.map((inv) => (
                  <li key={inv.id}>
                    <Link
                      href={`/dashboard/invoices/${inv.id}`}
                      className="flex items-center justify-between gap-3 py-4"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-[17px] font-semibold">
                          {inv.clientName ?? "Client supprimé"}
                        </span>
                        <span
                          className={cn(
                            "block text-[15px]",
                            inv.late ? "text-destructive" : "text-muted-foreground"
                          )}
                        >
                          {inv.invoiceNumber}, échéance {formatDate(inv.dueDate, SHORT)}
                        </span>
                      </span>
                      <span className="flex shrink-0 flex-col items-end gap-1.5">
                        <span className="font-semibold tabular-nums">{formatEUR(inv.total)}</span>
                        <InvoiceStatusBadge status={inv.late ? "overdue" : inv.status} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="hidden overflow-hidden rounded-2xl bg-card px-2 py-1 md:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Numéro</TableHead>
                      <TableHead>Client</TableHead>
                      <TableHead>Émise le</TableHead>
                      <TableHead>Échéance</TableHead>
                      <TableHead className="text-right">Montant TTC</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {shown.map((inv) => (
                      <TableRow key={inv.id}>
                        <TableCell>
                          <Link
                            href={`/dashboard/invoices/${inv.id}`}
                            className="font-semibold underline-offset-4 hover:text-primary hover:underline"
                          >
                            {inv.invoiceNumber}
                          </Link>
                        </TableCell>
                        <TableCell className="font-semibold">
                          {inv.clientName ?? "Client supprimé"}
                        </TableCell>
                        <TableCell className="whitespace-nowrap text-muted-foreground">
                          {formatDate(inv.issueDate, SHORT)}
                        </TableCell>
                        <TableCell
                          className={cn(
                            "whitespace-nowrap",
                            inv.late ? "text-destructive" : "text-muted-foreground"
                          )}
                        >
                          {formatDate(inv.dueDate, SHORT)}
                        </TableCell>
                        <TableCell className="whitespace-nowrap text-right font-semibold tabular-nums">
                          {formatEUR(inv.total)}
                        </TableCell>
                        <TableCell>
                          <InvoiceStatusBadge status={inv.late ? "overdue" : inv.status} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
