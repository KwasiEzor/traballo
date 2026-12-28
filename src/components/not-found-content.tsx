"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, LifeBuoy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/logo";
import { Mascot } from "@/components/shared/mascot";

const EASE = [0.16, 1, 0.3, 1] as const;

const QUICK_LINKS = [
  { href: "/fonctionnalites", label: "Fonctionnalités" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/contact", label: "Contact" },
];

export function NotFoundContent() {
  const reduced = useReducedMotion();
  const rise = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: EASE },
        };

  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden bg-background">
      <header className="container-page relative z-10 py-6">
        <Link href="/" aria-label="Traballo — accueil">
          <Logo />
        </Link>
      </header>

      <div className="container-page relative z-10 flex flex-1 flex-col items-center justify-center py-12 text-center sm:py-16">
        <Mascot pose="error" size={220} className="mx-auto mb-2" />

        <motion.h1
          {...rise(0.12)}
          className="title-lg mt-4"
        >
          Cette page n&apos;existe pas
        </motion.h1>

        <motion.p
          {...rise(0.18)}
          className="mt-4 max-w-md text-lg text-pretty text-muted-foreground"
        >
          Le lien est peut-être incorrect, ou la page a été déplacée. Rien de
          grave.
        </motion.p>

        <motion.div
          {...rise(0.24)}
          className="mt-8 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row"
        >
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href="/">
              Retour à l&apos;accueil
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
            <Link href="/contact">
              <LifeBuoy className="size-4" />
              Nous contacter
            </Link>
          </Button>
        </motion.div>

        <motion.nav
          {...rise(0.3)}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
        >
          {QUICK_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              {l.label}
            </Link>
          ))}
        </motion.nav>
      </div>
    </main>
  );
}
