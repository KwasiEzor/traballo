import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { and, asc, eq, gte, lt } from "drizzle-orm";
import { requireAuth } from "@/lib/auth";
import { withTenant } from "@/lib/db/tenant";
import { appointments as apptTable, clients } from "@/db/schema";
import { dayLabel, hourLabel, mondayOf, parseWeek } from "@/lib/dashboard/agenda";
import { addDays, parisDate, parisDayBounds } from "@/lib/time";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/dashboard/page-header";
import { EmptyState } from "@/components/dashboard/empty-state";
import { NoticeBand } from "@/components/dashboard/notice-band";
import {
  CancelAppointmentButton,
  SetAppointmentButton,
} from "@/components/dashboard/quick-actions";
import { WeekGrid, WeekList } from "@/components/dashboard/week-grid";
import { Button } from "@/components/ui/button";
import { AppointmentNoticeToast } from "./appointment-notice-toast";

export const metadata: Metadata = { title: "Agenda" };
export const dynamic = "force-dynamic";

const PATH = "/dashboard/appointments";

export default async function AppointmentsPage({
  searchParams,
}: {
  searchParams: Promise<{ confirmation?: string; semaine?: string }>;
}) {
  const { tenantId } = await requireAuth();
  const { confirmation, semaine } = await searchParams;

  const now = new Date();
  const today = parisDate(now);
  const monday = parseWeek(semaine, today);
  const nextMonday = addDays(monday, 7);
  const isCurrent = monday === mondayOf(today);

  const columns = {
    id: apptTable.id,
    title: apptTable.title,
    startTime: apptTable.startTime,
    endTime: apptTable.endTime,
    status: apptTable.status,
    clientName: clients.name,
  };
  const clientJoin = and(
    eq(clients.id, apptTable.clientId),
    eq(clients.tenantId, tenantId)
  );

  const { week, pending, next } = await withTenant(tenantId, async (tx) => ({
    week: await tx
      .select(columns)
      .from(apptTable)
      .leftJoin(clients, clientJoin)
      .where(
        and(
          eq(apptTable.tenantId, tenantId),
          gte(apptTable.startTime, parisDayBounds(monday).start),
          lt(apptTable.startTime, parisDayBounds(nextMonday).start)
        )
      )
      .orderBy(asc(apptTable.startTime)),
    // Whatever the week shown: a client is waiting for an answer.
    pending: await tx
      .select(columns)
      .from(apptTable)
      .leftJoin(clients, clientJoin)
      .where(
        and(
          eq(apptTable.tenantId, tenantId),
          eq(apptTable.status, "pending"),
          gte(apptTable.startTime, now)
        )
      )
      .orderBy(asc(apptTable.startTime))
      .limit(3),
    // Where to go from an empty week.
    next: await tx
      .select({ startTime: apptTable.startTime })
      .from(apptTable)
      .where(
        and(
          eq(apptTable.tenantId, tenantId),
          gte(apptTable.startTime, parisDayBounds(nextMonday).start)
        )
      )
      .orderBy(asc(apptTable.startTime))
      .limit(1),
  }));

  // The weekend only shows when there is work on it.
  const allDays = Array.from({ length: 7 }, (_, i) => addDays(monday, i));
  const lastBusy = Math.max(
    4,
    ...week.map((a) => allDays.indexOf(parisDate(a.startTime)))
  );
  const days = allDays.slice(0, lastBusy + 1);
  const nextWeekWithWork = next[0] && mondayOf(parisDate(next[0].startTime));

  return (
    <>
      <AppointmentNoticeToast status={confirmation} />
      <PageHeader
        title={`Semaine du ${formatDate(monday, { day: "numeric", month: "long" })}`}
        actions={
          <>
            <Button asChild variant="outline" size="icon" className="size-12 border-transparent">
              <Link href={`${PATH}?semaine=${addDays(monday, -7)}`} aria-label="Semaine précédente">
                <ChevronLeft className="size-6" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="icon" className="size-12 border-transparent">
              <Link href={`${PATH}?semaine=${nextMonday}`} aria-label="Semaine suivante">
                <ChevronRight className="size-6" />
              </Link>
            </Button>
            {!isCurrent && (
              <Button asChild variant="outline" className="border-transparent">
                <Link href={PATH}>Cette semaine</Link>
              </Button>
            )}
            <Button asChild variant="outline" className="border-transparent">
              <Link href={`${PATH}/availability`}>Disponibilités</Link>
            </Button>
            <Button asChild>
              <Link href={`${PATH}/new`}>
                <Plus className="size-5" /> Nouveau rendez-vous
              </Link>
            </Button>
          </>
        }
      />

      {pending.length > 0 && (
        <div className="mb-5 space-y-3">
          {pending.map((a) => (
            <NoticeBand
              key={a.id}
              soft
              className="py-4"
              actions={
                <>
                  <CancelAppointmentButton id={a.id} variant="ghost" size="sm" />
                  <SetAppointmentButton
                    id={a.id}
                    to="confirmed"
                    size="sm"
                    className="bg-foreground text-background hover:bg-foreground/85"
                  />
                </>
              }
            >
              <Link href={`${PATH}/${a.id}`} className="text-[17px] hover:underline">
                <b>{a.clientName ?? a.title}</b>
                {a.clientName && `, ${a.title}`} : à confirmer pour{" "}
                {dayLabel(parisDate(a.startTime), today).toLowerCase()} à{" "}
                {hourLabel(a.startTime)}.
              </Link>
            </NoticeBand>
          ))}
        </div>
      )}

      {week.length === 0 ? (
        <EmptyState
          mascotPose="empty"
          title={isCurrent ? "Rien cette semaine" : "Une semaine libre"}
          description={
            nextWeekWithWork
              ? `Votre prochain rendez-vous est dans la semaine du ${formatDate(nextWeekWithWork, { day: "numeric", month: "long" })}.`
              : "Planifiez un rendez-vous : le client peut recevoir une confirmation par e-mail."
          }
          action={
            <div className="flex flex-wrap justify-center gap-2.5">
              {nextWeekWithWork && (
                <Button asChild variant="secondary" size="lg">
                  <Link href={`${PATH}?semaine=${nextWeekWithWork}`}>Voir cette semaine-là</Link>
                </Button>
              )}
              <Button asChild size="lg">
                <Link href={`${PATH}/new`}>Planifier</Link>
              </Button>
            </div>
          }
        />
      ) : (
        <>
          <div className="hidden md:block">
            <WeekGrid days={days} items={week} now={now} />
          </div>
          <div className="md:hidden">
            <WeekList days={days} items={week} now={now} />
          </div>
        </>
      )}
    </>
  );
}
