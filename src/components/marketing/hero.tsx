"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Mascot } from "@/components/shared/mascot";
import { APP_URL } from "@/lib/marketing/nav";

const EASE = [0.16, 1, 0.3, 1] as const;
const TASK_MS = 3600;

/** What the app hands the artisan next, one at a time. */
const TASKS = [
  { title: "Relancer SCI Lumière", detail: "2 340 €, 8 jours de retard", action: "Relancer" },
  { title: "Répondre à M. Rossi", detail: "Demande reçue cette nuit", action: "Lire" },
  { title: "Rendez-vous de Mme Diallo", detail: "Jeudi à 10 h", action: "Confirmer" },
];

/** Decorative preview of the artisan's home screen. */
function TodayPreview() {
  const reduced = useReducedMotion();
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % TASKS.length), TASK_MS);
    return () => clearInterval(id);
  }, [reduced]);

  const task = TASKS[index];

  return (
    <div
      aria-hidden="true"
      className="relative z-10 mx-auto flex w-full max-w-[25rem] flex-col gap-4 rounded-t-3xl bg-card px-5 pt-6 pb-5 text-card-foreground shadow-xl"
    >
      <p className="font-display text-[1.375rem] font-bold leading-tight">
        Bonjour Jean, 3 chantiers aujourd&apos;hui
      </p>
      <div className="flex flex-col gap-4 rounded-2xl bg-deep p-5 text-deep-foreground">
        <div className="flex items-center justify-between gap-3 text-[15px] font-semibold">
          <span>9 h à 11 h</span>
          <span className="rounded-full bg-helmet px-3 py-1 text-sm text-helmet-foreground">
            Prochain chantier
          </span>
        </div>
        <div>
          <p className="font-display text-2xl font-bold leading-tight">
            Remplacer le chauffe-eau
          </p>
          <p className="mt-1 text-[15px] text-deep-muted">
            Mme Bernard, 14 rue des Tilleuls, Charleroi
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 font-semibold">
          <span className="flex h-12 items-center justify-center gap-2 rounded-lg bg-white text-[#132f80]">
            <MapPin className="size-[18px]" /> Itinéraire
          </span>
          <span className="flex h-12 items-center justify-center gap-2 rounded-lg bg-white/15">
            <Phone className="size-[18px]" /> Appeler
          </span>
        </div>
      </div>
      <div className="h-14 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={task.title}
            className="flex h-14 items-center justify-between gap-3"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <span className="min-w-0">
              <span className="block truncate font-semibold">{task.title}</span>
              <span className="block truncate text-[15px] text-muted-foreground">
                {task.detail}
              </span>
            </span>
            <span className="flex h-11 shrink-0 items-center rounded-md bg-helmet px-3.5 text-[15px] font-semibold text-helmet-foreground">
              {task.action}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function Hero() {
  const reduced = useReducedMotion();
  const rise = (delay: number, y = 20) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: EASE },
        };

  return (
    // Pulled under the sticky header so the blue panel runs to the very top.
    <section className="relative overflow-hidden bg-background xl:-mt-18">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 hidden w-[48.5%] rounded-bl-[3.5rem] bg-[#1c46b8] lg:block dark:bg-deep"
      />
      <div className="relative mx-auto grid w-full max-w-7xl lg:grid-cols-[1.06fr_1fr]">
        <div className="flex flex-col justify-center px-5 pt-10 pb-12 sm:px-8 lg:py-24 lg:pr-12 xl:pt-40">
          <motion.h1 className="title-xl text-foreground" {...rise(0)}>
            Vous faites le&nbsp;chantier. On&nbsp;fait le&nbsp;reste.
          </motion.h1>
          <motion.p
            className="mt-6 max-w-[30em] text-lg leading-normal text-foreground/80 sm:text-xl"
            {...rise(0.08)}
          >
            Votre site, vos factures, vos rendez-vous et vos clients dans une
            seule application, pensée pour être utilisée debout, d&apos;une main.
          </motion.p>
          <motion.div className="mt-8 flex flex-col gap-3 sm:flex-row" {...rise(0.16)}>
            <Button asChild size="xl">
              <a href={`${APP_URL}/auth/signup`}>Créer mon compte gratuit</a>
            </Button>
            <Button asChild size="xl" variant="outline" className="border-transparent">
              <Link href="/tarifs">Voir les tarifs</Link>
            </Button>
          </motion.div>
          <motion.p className="mt-5 text-muted-foreground" {...rise(0.22)}>
            Gratuit pour commencer. Sans carte bancaire.
          </motion.p>
        </div>

        <div className="relative flex flex-col items-center justify-end rounded-t-[2.5rem] bg-[#1c46b8] px-5 pt-8 sm:px-8 lg:rounded-none lg:bg-transparent lg:pt-24 xl:pt-28 dark:bg-deep lg:dark:bg-transparent">
          <Mascot pose="empty" size={250} className="-mb-9" />
          <motion.div className="w-full" {...rise(0.2, 40)}>
            <TodayPreview />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
