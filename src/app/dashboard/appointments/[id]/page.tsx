import { notFound } from "next/navigation";
import Link from "next/link";
import { and, eq } from "drizzle-orm";
import { requireAuth } from "@/lib/auth";
import { withTenant } from "@/lib/db/tenant";
import { appointments as apptTable } from "@/db/schema";
import { dayLabel, hourLabel } from "@/lib/dashboard/agenda";
import { parisDate } from "@/lib/time";
import { ClientLinks } from "@/components/dashboard/client-links";
import { PageHeader } from "@/components/dashboard/page-header";
import { AppointmentStatusBadge } from "@/components/dashboard/status-badge";
import { AppointmentActions } from "./appointment-actions";

export const dynamic = "force-dynamic";

export default async function AppointmentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { tenantId } = await requireAuth();

  const appt = await withTenant(tenantId, (tx) =>
    tx.query.appointments.findFirst({
      where: and(eq(apptTable.id, id), eq(apptTable.tenantId, tenantId)),
      with: { client: true },
    })
  );
  if (!appt) notFound();

  return (
    <>
      <PageHeader
        title={appt.title}
        back={{ label: "Agenda", href: "/dashboard/appointments" }}
        actions={<AppointmentActions id={appt.id} status={appt.status} />}
      />

      <div className="grid items-start gap-5 lg:grid-cols-2">
        <section className="rounded-2xl bg-deep p-7 text-deep-foreground">
          <p className="font-display text-[1.75rem] font-bold leading-tight">
            {dayLabel(parisDate(appt.startTime), parisDate())}
          </p>
          <p className="mt-1 text-xl text-deep-muted">
            {hourLabel(appt.startTime)} à {hourLabel(appt.endTime)}
          </p>
          <div className="mt-5">
            <AppointmentStatusBadge status={appt.status} />
          </div>
        </section>

        {appt.client && (
          <section className="rounded-2xl bg-card p-6">
            <h2 className="text-[1.375rem] font-bold">
              <Link href={`/dashboard/clients/${appt.client.id}`} className="hover:underline">
                {appt.client.name}
              </Link>
            </h2>
            {appt.client.address && (
              <p className="mt-1 mb-4 whitespace-pre-line text-muted-foreground">
                {appt.client.address}
              </p>
            )}
            <div className="mt-4">
              <ClientLinks client={appt.client} />
            </div>
          </section>
        )}

        {appt.notes && (
          <section className="rounded-2xl bg-card p-6 lg:col-span-2">
            <h2 className="text-[1.375rem] font-bold">Notes</h2>
            <p className="mt-2 whitespace-pre-line text-[17px] leading-normal">{appt.notes}</p>
          </section>
        )}
      </div>
    </>
  );
}
