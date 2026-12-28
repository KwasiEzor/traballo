import { notFound } from "next/navigation";
import Link from "next/link";
import { and, eq } from "drizzle-orm";
import { requireAuth } from "@/lib/auth";
import { withTenant } from "@/lib/db/tenant";
import { artisanProfiles, invoices as invoicesTable } from "@/db/schema";
import { remindersIncluded } from "@/lib/invoices/reminders";
import { isLate } from "@/lib/invoices/list";
import { parisDate } from "@/lib/time";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/dashboard/page-header";
import { InvoiceStatusBadge } from "@/components/dashboard/status-badge";
import { InvoicePaper } from "@/components/dashboard/invoice-paper";
import { Button } from "@/components/ui/button";
import { InvoiceActions } from "../invoice-actions";
import { InvoiceReminderPause } from "../invoice-reminder-pause";

export const dynamic = "force-dynamic";

export default async function InvoiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { tenantId, plan } = await requireAuth();

  const [invoice, [settings]] = await Promise.all([
    withTenant(tenantId, (tx) =>
      tx.query.invoices.findFirst({
        where: and(eq(invoicesTable.id, id), eq(invoicesTable.tenantId, tenantId)),
        with: { client: true, items: true },
      })
    ),
    withTenant(tenantId, (tx) =>
      tx
        .select({
          invoiceReminders: artisanProfiles.invoiceReminders,
          businessName: artisanProfiles.businessName,
          address: artisanProfiles.address,
        })
        .from(artisanProfiles)
        .where(eq(artisanProfiles.tenantId, tenantId))
        .limit(1)
    ),
  ]);
  if (!invoice) notFound();
  const late = isLate(invoice, parisDate());
  const showReminders =
    ["sent", "viewed", "overdue"].includes(invoice.status) && remindersIncluded(plan);

  return (
    <>
      <PageHeader
        title={invoice.invoiceNumber}
        back={{ label: "Factures", href: "/dashboard/invoices" }}
        actions={
          <InvoiceActions
            invoice={{
              id: invoice.id,
              invoiceNumber: invoice.invoiceNumber,
              status: invoice.status,
              client: { name: invoice.client.name, email: invoice.client.email },
            }}
          />
        }
      />

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <InvoicePaper
          artisan={{
            businessName: settings?.businessName ?? "Votre entreprise",
            address: settings?.address,
          }}
          client={invoice.client}
          number={invoice.invoiceNumber}
          issueDate={invoice.issueDate}
          dueDate={invoice.dueDate}
          lines={invoice.items.map((it) => ({
            description: it.description,
            quantity: Number(it.quantity),
            unitPrice: Number(it.unitPrice),
            taxRate: Number(it.taxRate),
          }))}
          subtotal={Number(invoice.subtotal)}
          tax={Number(invoice.taxAmount)}
        />

        <div className="min-w-0 space-y-5">
          <section className="space-y-3 rounded-2xl bg-card p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold">Suivi</h2>
              <InvoiceStatusBadge status={late ? "overdue" : invoice.status} />
            </div>
            <dl className="space-y-2.5">
              <Row label="Créée le" value={formatDate(invoice.createdAt)} />
              {invoice.sentAt && <Row label="Envoyée le" value={formatDate(invoice.sentAt)} />}
              <Row label="Échéance" value={formatDate(invoice.dueDate)} />
              {invoice.paidAt && <Row label="Payée le" value={formatDate(invoice.paidAt)} />}
            </dl>
          </section>

          <section className="rounded-2xl bg-card p-6">
            <h2 className="text-xl font-bold">{invoice.client.name}</h2>
            {invoice.client.email ? (
              <p className="mt-1 break-words text-muted-foreground">{invoice.client.email}</p>
            ) : (
              <p className="mt-1 text-muted-foreground">
                Pas d&apos;adresse e-mail : ajoutez-la pour pouvoir envoyer la facture.
              </p>
            )}
            <Button asChild variant="secondary" size="sm" className="mt-4">
              <Link href={`/dashboard/clients/${invoice.clientId}`}>Voir la fiche</Link>
            </Button>
          </section>

          {showReminders && (
            <section className="space-y-3 rounded-2xl bg-card p-6">
              <h2 className="text-xl font-bold">Relances automatiques</h2>
              <InvoiceReminderPause
                invoiceId={invoice.id}
                paused={invoice.remindersPaused}
                enabledInSettings={settings?.invoiceReminders ?? true}
              />
            </section>
          )}
        </div>
      </div>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-semibold">{value}</dd>
    </div>
  );
}
