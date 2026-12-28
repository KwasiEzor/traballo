import { and, asc, eq, gte, inArray, isNull, lt, like, ne, or, sql } from "drizzle-orm";
import { requireAuth } from "@/lib/auth";
import { withTenant } from "@/lib/db/tenant";
import { invoices, appointments, clients, notifications } from "@/db/schema";
import { parisDate, parisDayBounds } from "@/lib/time";

const UNPAID = ["sent", "viewed", "overdue"] as const;
/** Rows of each kind shown in « À régler ». */
const TODO_LIMIT = 3;

export interface HomeAppointment {
  id: string;
  title: string;
  startTime: Date;
  endTime: Date;
  status: string;
  clientId: string | null;
  clientName: string | null;
  clientPhone: string | null;
  clientAddress: string | null;
}

export interface OverdueInvoice {
  id: string;
  invoiceNumber: string;
  total: string;
  dueDate: string;
  clientName: string | null;
  clientEmail: string | null;
}

export interface DashboardSummary {
  today: string;
  paidThisMonth: number;
  paidCount: number;
  outstanding: number;
  outstandingCount: number;
  overdueTotal: number;
  /** Site and assistant enquiries received this month. */
  leadsThisMonth: number;
  /** Jobs of the day, cancelled ones aside. */
  jobsToday: number;
  /** Not finished yet, soonest first. */
  upcoming: HomeAppointment[];
  overdueInvoices: OverdueInvoice[];
  pendingAppointments: HomeAppointment[];
  unreadLeads: Array<{ id: string; title: string; body: string | null; createdAt: Date }>;
}

const appointmentColumns = {
  id: appointments.id,
  title: appointments.title,
  startTime: appointments.startTime,
  endTime: appointments.endTime,
  status: appointments.status,
  clientId: appointments.clientId,
  clientName: clients.name,
  clientPhone: clients.phone,
  clientAddress: clients.address,
};

export async function getDashboardSummary(): Promise<DashboardSummary> {
  const { tenantId, userId } = await requireAuth();
  const now = new Date();
  const today = parisDate(now);
  const day = parisDayBounds(today);
  const monthStart = parisDayBounds(`${today.slice(0, 7)}-01`).start;

  const clientJoin = and(
    eq(clients.id, appointments.clientId),
    eq(clients.tenantId, tenantId)
  );
  const myLeads = and(
    eq(notifications.tenantId, tenantId),
    or(eq(notifications.userId, userId), isNull(notifications.userId)),
    like(notifications.type, "leads.%")
  );

  return withTenant(tenantId, async (tx) => {
    const [paid] = await tx
      .select({
        sum: sql<string>`coalesce(sum(${invoices.total}), 0)`,
        count: sql<number>`count(*)::int`,
      })
      .from(invoices)
      .where(
        and(
          eq(invoices.tenantId, tenantId),
          eq(invoices.status, "paid"),
          gte(invoices.paidAt, monthStart)
        )
      );

    const [out] = await tx
      .select({
        sum: sql<string>`coalesce(sum(${invoices.total}), 0)`,
        count: sql<number>`count(*)::int`,
        overdue: sql<string>`coalesce(sum(${invoices.total}) filter (where ${invoices.dueDate} < ${today}), 0)`,
      })
      .from(invoices)
      .where(and(eq(invoices.tenantId, tenantId), inArray(invoices.status, [...UNPAID])));

    const [jobs] = await tx
      .select({ count: sql<number>`count(*)::int` })
      .from(appointments)
      .where(
        and(
          eq(appointments.tenantId, tenantId),
          gte(appointments.startTime, day.start),
          lt(appointments.startTime, day.end),
          ne(appointments.status, "cancelled")
        )
      );

    const upcoming = await tx
      .select(appointmentColumns)
      .from(appointments)
      .leftJoin(clients, clientJoin)
      .where(
        and(
          eq(appointments.tenantId, tenantId),
          gte(appointments.endTime, now),
          inArray(appointments.status, ["pending", "confirmed"])
        )
      )
      .orderBy(asc(appointments.startTime))
      .limit(4);

    const pendingAppointments = await tx
      .select(appointmentColumns)
      .from(appointments)
      .leftJoin(clients, clientJoin)
      .where(
        and(
          eq(appointments.tenantId, tenantId),
          eq(appointments.status, "pending"),
          gte(appointments.startTime, now)
        )
      )
      .orderBy(asc(appointments.startTime))
      .limit(TODO_LIMIT);

    const overdueInvoices = await tx
      .select({
        id: invoices.id,
        invoiceNumber: invoices.invoiceNumber,
        total: invoices.total,
        dueDate: invoices.dueDate,
        clientName: clients.name,
        clientEmail: clients.email,
      })
      .from(invoices)
      .leftJoin(
        clients,
        and(eq(clients.id, invoices.clientId), eq(clients.tenantId, tenantId))
      )
      .where(
        and(
          eq(invoices.tenantId, tenantId),
          inArray(invoices.status, [...UNPAID]),
          lt(invoices.dueDate, today)
        )
      )
      .orderBy(asc(invoices.dueDate))
      .limit(TODO_LIMIT);

    const [leads] = await tx
      .select({ count: sql<number>`count(*)::int` })
      .from(notifications)
      .where(and(myLeads, gte(notifications.createdAt, monthStart)));

    const unreadLeads = await tx
      .select({
        id: notifications.id,
        title: notifications.title,
        body: notifications.body,
        createdAt: notifications.createdAt,
      })
      .from(notifications)
      .where(and(myLeads, isNull(notifications.readAt)))
      .orderBy(sql`${notifications.createdAt} desc`)
      .limit(TODO_LIMIT);

    return {
      today,
      paidThisMonth: Number(paid?.sum ?? 0),
      paidCount: paid?.count ?? 0,
      outstanding: Number(out?.sum ?? 0),
      outstandingCount: out?.count ?? 0,
      overdueTotal: Number(out?.overdue ?? 0),
      leadsThisMonth: leads?.count ?? 0,
      jobsToday: jobs?.count ?? 0,
      upcoming,
      overdueInvoices,
      pendingAppointments,
      unreadLeads,
    };
  });
}
