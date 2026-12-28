import { notFound } from "next/navigation";
import Link from "next/link";
import { and, eq } from "drizzle-orm";
import { Plus } from "lucide-react";
import { requireAuth } from "@/lib/auth";
import { withTenant } from "@/lib/db/tenant";
import { clients as clientsTable } from "@/db/schema";
import { listClients } from "@/lib/dashboard/clients";
import { hourLabel } from "@/lib/dashboard/agenda";
import { isLate } from "@/lib/invoices/list";
import { parisDate } from "@/lib/time";
import { formatEUR, formatDate } from "@/lib/utils";
import { ClientLinks } from "@/components/dashboard/client-links";
import { ClientList } from "@/components/dashboard/client-list";
import { PageHeader } from "@/components/dashboard/page-header";
import {
  InvoiceStatusBadge,
  AppointmentStatusBadge,
} from "@/components/dashboard/status-badge";
import { Button } from "@/components/ui/button";
import { ClientDangerZone } from "./client-danger-zone";

export const dynamic = "force-dynamic";

export default async function ClientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { tenantId } = await requireAuth();

  const [clients, client] = await Promise.all([
    listClients(),
    withTenant(tenantId, (tx) =>
      tx.query.clients.findFirst({
        where: and(
          eq(clientsTable.id, id),
          eq(clientsTable.tenantId, tenantId),
        ),
        with: {
          invoices: {
            orderBy: (i, { desc }) => [desc(i.createdAt)],
            limit: 8,
          },
          appointments: {
            orderBy: (a, { desc }) => [desc(a.startTime)],
            limit: 8,
          },
        },
      }),
    ),
  ]);

  if (!client) notFound();

  const history = [
    ...client.invoices.map((inv) => ({
      key: `i-${inv.id}`,
      at: new Date(`${inv.issueDate}T12:00:00Z`),
      href: `/dashboard/invoices/${inv.id}`,
      title: `Facture ${inv.invoiceNumber}`,
      detail: formatEUR(inv.total),
      badge: (
        <InvoiceStatusBadge
          status={isLate(inv, parisDate()) ? "overdue" : inv.status}
        />
      ),
    })),
    ...client.appointments.map((a) => ({
      key: `a-${a.id}`,
      at: a.startTime,
      href: `/dashboard/appointments/${a.id}`,
      title: a.title,
      detail: `Rendez-vous de ${hourLabel(a.startTime)}`,
      badge: <AppointmentStatusBadge status={a.status} />,
    })),
  ].sort((a, b) => b.at.getTime() - a.at.getTime());

  return (
    <>
      <PageHeader
        title={client.name}
        back={{ label: "Clients", href: "/dashboard/clients" }}
        description={client.address?.replace(/\s*\n+\s*/g, ", ")}
        actions={
          <Button asChild variant="outline" className="border-transparent">
            <Link href={`/dashboard/clients/${client.id}/edit`}>Modifier</Link>
          </Button>
        }
      />

      <div className="grid items-start gap-6 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <div className="hidden lg:block">
          <ClientList clients={clients} currentId={client.id} compact />
        </div>

        <div className="min-w-0 space-y-5">
          <section aria-label="Contacter" className="rounded-2xl bg-card p-6">
            <ClientLinks client={client} />
            <p className="mt-4 break-words text-muted-foreground">
              {client.email && <>{client.email}, </>}
              {client.email ? "client" : "Client"} depuis le{" "}
              {formatDate(client.createdAt)}
            </p>
          </section>

          <section className="rounded-2xl bg-card px-6 pt-5 pb-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[1.375rem] font-bold">Historique</h2>
              <Button asChild variant="secondary" size="sm">
                <Link href={`/dashboard/appointments/new?client=${client.id}`}>
                  <Plus className="size-5" /> Rendez-vous
                </Link>
              </Button>
            </div>
            {history.length === 0 ? (
              <p className="py-6 text-muted-foreground">
                Ses rendez-vous et ses factures apparaîtront ici.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-border">
                {history.map((h) => (
                  <li key={h.key}>
                    <Link
                      href={h.href}
                      className="-mx-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-lg px-3 py-3.5 hover:bg-muted/60"
                    >
                      <span className="w-20 shrink-0 text-[15px] text-muted-foreground">
                        {formatDate(h.at, { day: "numeric", month: "short" })}
                      </span>
                      <span className="min-w-0 flex-1 basis-40">
                        <span className="block font-semibold">{h.title}</span>
                        <span className="block text-[15px] text-muted-foreground">
                          {h.detail}
                        </span>
                      </span>
                      {h.badge}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {client.notes && (
            <section className="rounded-2xl bg-card p-6">
              <h2 className="text-[1.375rem] font-bold">Notes</h2>
              <p className="mt-2 whitespace-pre-line text-[17px] leading-normal">
                {client.notes}
              </p>
            </section>
          )}

          <ClientDangerZone clientId={client.id} />
        </div>
      </div>
    </>
  );
}
