import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Phone, Plus } from "lucide-react";
import { requireAuth } from "@/lib/auth";
import { getArtisanProfile } from "@/lib/artisan/profile";
import { heroImageFor } from "@/lib/artisan/site-data";
import {
  getDashboardSummary,
  type DashboardSummary,
  type HomeAppointment,
} from "@/lib/dashboard/queries";
import {
  capitalize,
  dayLabel,
  hourLabel,
  mapsUrl,
  telHref,
} from "@/lib/dashboard/agenda";
import { daysOverdue } from "@/lib/invoices/reminders";
import { timeAgo } from "@/lib/notifications/present";
import { parisDate } from "@/lib/time";
import { formatDate, formatEUR } from "@/lib/utils";
import { Mascot } from "@/components/shared/mascot";
import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { NoticeBand } from "@/components/dashboard/notice-band";
import { UpgradeCard } from "@/components/dashboard/upgrade-cta";
import {
  RemindInvoiceButton,
  SetAppointmentButton,
} from "@/components/dashboard/quick-actions";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

const plural = (n: number, word: string) => `${n} ${word}${n > 1 ? "s" : ""}`;

export default async function DashboardHome({
  searchParams,
}: {
  searchParams: Promise<{ welcome?: string }>;
}) {
  const { welcome } = await searchParams;
  const [{ plan }, profile, s] = await Promise.all([
    requireAuth(),
    getArtisanProfile(),
    getDashboardSummary(),
  ]);
  const firstName = (profile?.ownerName ?? "").trim().split(/\s+/)[0];
  const [next, ...later] = s.upcoming;
  const month = formatDate(s.today, { month: "long" });
  const jobs =
    s.jobsToday === 0
      ? "rien de prévu à l'agenda"
      : `${s.jobsToday} rendez-vous`;

  return (
    <>
      <PageHeader
        title={firstName ? `Bonjour ${firstName}` : "Bonjour"}
        description={`${capitalize(
          formatDate(s.today, {
            weekday: "long",
            day: "numeric",
            month: "long",
          }),
        )}, ${jobs}`}
        actions={
          <Button asChild>
            <Link href="/dashboard/invoices/new">
              <Plus className="size-5" /> Nouvelle facture
            </Link>
          </Button>
        }
      />

      {welcome && (
        <NoticeBand
          className="mb-5"
          title="Votre atelier est ouvert"
          actions={
            <Button
              asChild
              className="bg-[#23140b] text-white hover:bg-[#23140b]/85"
            >
              <Link href="/dashboard/site">Voir mon site</Link>
            </Button>
          }
        >
          Votre site attend votre accord. Relisez-le, puis publiez-le quand il
          vous plaît.
        </NoticeBand>
      )}

      <div className="grid gap-5 xl:grid-cols-[3fr_2fr]">
        <div className="flex min-w-0 flex-col gap-5">
          {next ? (
            <NextJob
              job={next}
              today={s.today}
              photo={heroImageFor(profile?.tradeType ?? null)}
            />
          ) : (
            <NoJob />
          )}
          {later.length > 0 && (
            <section className="flex-1 rounded-2xl bg-card px-6 pt-5 pb-3">
              <h2 className="text-[1.375rem] font-bold">Ensuite</h2>
              <ul className="mt-2 divide-y divide-border">
                {later.map((a) => (
                  <li key={a.id}>
                    <LaterJob job={a} today={s.today} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
        <Todo summary={s} />
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label={`Encaissé en ${month}`}
          value={formatEUR(s.paidThisMonth)}
          hint={
            s.paidCount > 0
              ? plural(s.paidCount, "facture")
              : "aucune facture réglée"
          }
        />
        <StatCard
          label="Encore à recevoir"
          value={formatEUR(s.outstanding)}
          hint={
            s.overdueTotal > 0
              ? `dont ${formatEUR(s.overdueTotal)} en retard`
              : s.outstandingCount > 0
                ? plural(s.outstandingCount, "facture")
                : "tout est réglé"
          }
          tone={s.overdueTotal > 0 ? "alert" : "muted"}
        />
        <StatCard
          label="Demandes du site"
          value={s.leadsThisMonth}
          hint={`en ${month}`}
        />
      </div>

      <UpgradeCard plan={plan} className="mt-5" />
    </>
  );
}

function NextJob({
  job,
  today,
  photo,
}: {
  job: HomeAppointment;
  today: string;
  photo: string;
}) {
  const day = parisDate(job.startTime);
  const route = mapsUrl(job.clientAddress);
  const call = telHref(job.clientPhone);
  const place = [job.clientName, job.clientAddress?.replace(/\s*\n+\s*/g, ", ")]
    .filter(Boolean)
    .join(", ");

  return (
    <section className="relative isolate flex min-h-80 flex-col gap-5 overflow-hidden rounded-2xl bg-deep p-6 text-deep-foreground sm:p-7">
      {/* A photo of the artisan's own trade behind the job at hand. */}
      <Image
        src={photo}
        alt=""
        fill
        priority
        sizes="(min-width: 1280px) 60vw, 100vw"
        className="-z-20 object-cover object-[50%_20%]"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(#1c0f08b3,#1c0f0873_25%,#1c0f08e6_58%)]" />
      <div className="flex flex-wrap items-center justify-between gap-3 text-[17px] font-semibold">
        <span>
          {day !== today && `${dayLabel(day, today)}, `}
          {hourLabel(job.startTime)} à {hourLabel(job.endTime)}
        </span>
        <span className="rounded-full bg-helmet px-3.5 py-1 text-[15px] text-helmet-foreground">
          {job.startTime <= new Date() ? "En cours" : "Prochain rendez-vous"}
        </span>
      </div>
      <div className="mt-auto">
        <h2 className="text-4xl font-extrabold leading-none sm:text-5xl">
          <Link
            href={`/dashboard/appointments/${job.id}`}
            className="hover:underline"
          >
            {job.title}
          </Link>
        </h2>
        {place && <p className="mt-2 text-[17px]">{place}</p>}
      </div>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {route && (
          <Button
            asChild
            size="lg"
          >
            <a href={route} target="_blank" rel="noopener noreferrer">
              <MapPin className="size-5" /> Itinéraire
            </a>
          </Button>
        )}
        {call && (
          <Button
            asChild
            size="lg"
            className="bg-white/20 text-white backdrop-blur-sm hover:bg-white/30"
          >
            <a href={call}>
              <Phone className="size-5" /> Appeler
            </a>
          </Button>
        )}
        {!route && !call && (
          <Button
            asChild
            size="lg"
            className="bg-white/20 text-white backdrop-blur-sm hover:bg-white/30"
          >
            <Link href={`/dashboard/appointments/${job.id}`}>
              Voir le rendez-vous
            </Link>
          </Button>
        )}
      </div>
    </section>
  );
}

function NoJob() {
  return (
    <section className="flex flex-1 flex-col items-start justify-center gap-4 rounded-2xl bg-deep p-7 text-deep-foreground">
      <div>
        <h2 className="text-[1.75rem] font-bold leading-tight">
          Aucun rendez-vous à venir
        </h2>
        <p className="mt-2 text-[17px] text-deep-muted">
          Planifiez le prochain : l&apos;adresse et le numéro du client seront
          ici, prêts à servir.
        </p>
      </div>
      <Button asChild variant="helmet" size="lg">
        <Link href="/dashboard/appointments/new">Planifier un rendez-vous</Link>
      </Button>
    </section>
  );
}

function LaterJob({ job, today }: { job: HomeAppointment; today: string }) {
  const day = parisDate(job.startTime);
  return (
    <Link
      href={`/dashboard/appointments/${job.id}`}
      className="-mx-3 flex items-baseline gap-4 rounded-lg px-3 py-4 hover:bg-muted/60"
    >
      <span className="w-[4.75rem] shrink-0 font-display text-xl font-bold">
        {hourLabel(job.startTime)}
      </span>
      <span className="min-w-0">
        <span className="block text-[17px] font-semibold">{job.title}</span>
        <span className="block text-[15px] text-muted-foreground">
          {[day !== today && dayLabel(day, today), job.clientName]
            .filter(Boolean)
            .join(", ") || "Sans client"}
        </span>
      </span>
    </Link>
  );
}

function TodoRow({
  title,
  detail,
  alert,
  href,
  children,
}: {
  title: string;
  detail: string;
  alert?: boolean;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-center justify-between gap-4 py-4">
      <Link href={href} className="min-w-0 hover:underline">
        <span className="block truncate text-[17px] font-semibold">
          {title}
        </span>
        <span
          className={`block text-[15px] ${alert ? "text-destructive" : "text-muted-foreground"}`}
        >
          {detail}
        </span>
      </Link>
      {children}
    </li>
  );
}

function Todo({ summary: s }: { summary: DashboardSummary }) {
  const count =
    s.overdueInvoices.length +
    s.unreadLeads.length +
    s.pendingAppointments.length;
  const now = new Date();

  return (
    <section aria-label="À régler" className="flex min-w-0 flex-col gap-5">
      <div className="flex items-center gap-4 rounded-2xl bg-helmet px-5 py-4 text-helmet-foreground">
        <Mascot pose={count === 0 ? "success" : "welcome"} size={92} />
        <p className="text-lg font-semibold leading-snug">
          {count === 0
            ? "Rien à régler. Bonne journée !"
            : count === 1
              ? "Une petite chose à régler, et la journée est à vous."
              : `${count} petites choses à régler, et la journée est à vous.`}
        </p>
      </div>
      {count > 0 && (
        <ul className="flex-1 divide-y divide-border rounded-2xl bg-card px-6 py-1">
          {s.overdueInvoices.map((i) => {
            const late = daysOverdue(i.dueDate, s.today);
            return (
              <TodoRow
                key={i.id}
                title={i.clientName ?? i.invoiceNumber}
                detail={`${formatEUR(i.total)}, ${plural(late, "jour")} de retard`}
                href={`/dashboard/invoices/${i.id}`}
                alert
              >
                {i.clientEmail ? (
                  <RemindInvoiceButton invoice={i} variant="helmet" size="sm" />
                ) : (
                  <Button asChild variant="secondary" size="sm">
                    <Link href={`/dashboard/invoices/${i.id}`}>Voir</Link>
                  </Button>
                )}
              </TodoRow>
            );
          })}
          {s.unreadLeads.map((l) => (
            <TodoRow
              key={l.id}
              title={l.title}
              detail={`Reçue ${timeAgo(l.createdAt, now)}`}
              href="/dashboard/notifications"
            >
              <Button asChild variant="secondary" size="sm">
                <Link href="/dashboard/notifications">Lire</Link>
              </Button>
            </TodoRow>
          ))}
          {s.pendingAppointments.map((a) => (
            <TodoRow
              key={a.id}
              title={a.clientName ?? a.title}
              detail={`${dayLabel(parisDate(a.startTime), s.today)} à ${hourLabel(a.startTime)}`}
              href={`/dashboard/appointments/${a.id}`}
            >
              <SetAppointmentButton
                id={a.id}
                to="confirmed"
                variant="secondary"
                size="sm"
              />
            </TodoRow>
          ))}
        </ul>
      )}
      {count === 0 && (
        <Button asChild variant="outline" className="border-transparent">
          <Link href="/dashboard/appointments">
            Ouvrir l&apos;agenda <ArrowRight className="size-5" />
          </Link>
        </Button>
      )}
    </section>
  );
}
