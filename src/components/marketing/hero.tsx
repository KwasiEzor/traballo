"use client";

import * as React from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { APP_URL } from "@/lib/marketing/nav";
import type { TradeValue } from "@/lib/artisan/trades";

const SCENES: { trade: TradeValue; label: string; photo: string; alt: string; position: string }[] = [
  {
    trade: "couture",
    label: "Couture",
    photo: "/templates/trades/couture.webp",
    alt: "Une couturière à sa machine, dans la lumière chaude de son atelier",
    position: "object-[74%_50%] md:object-[60%_60%]",
  },
  {
    trade: "coiffure",
    label: "Coiffure",
    photo: "/photos/coiffeuse.webp",
    alt: "Une coiffeuse prépare sa cliente devant le miroir",
    position: "object-[76%_50%] md:object-[60%_8%]",
  },
  {
    trade: "lutherie",
    label: "Lutherie",
    photo: "/templates/trades/lutherie.webp",
    alt: "Un luthier règle une guitare sur son établi",
    position: "object-[68%_50%] md:object-[60%_0%]",
  },
  {
    trade: "bijouterie",
    label: "Bijouterie",
    photo: "/templates/trades/bijouterie.webp",
    alt: "Les mains d'un bijoutier soudent une bague à la flamme",
    position: "object-[45%_50%] md:object-[50%_55%]",
  },
];

const SCENE_MS = 5000;

/**
 * Full-screen opening, pulled under the sticky header: one craft after
 * another. Title and first photo are there at first paint; the other photos
 * load afterwards. No autoplay under prefers-reduced-motion.
 */
export function Hero() {
  const [active, setActive] = React.useState(0);
  const [ready, setReady] = React.useState(false);
  const [playing, setPlaying] = React.useState(false);

  React.useEffect(() => {
    setReady(true);
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  React.useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setActive((i) => (i + 1) % SCENES.length), SCENE_MS);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <section className="dark relative -mt-18 flex min-h-[max(100svh,40rem)] items-end overflow-hidden bg-background text-foreground">
      <div className="absolute inset-x-0 top-0 h-[56%] md:h-full">
        {SCENES.map(
          (s, i) =>
            (i === 0 || ready) && (
              <Image
                key={s.trade}
                src={s.photo}
                alt={i === active ? s.alt : ""}
                fill
                priority={i === 0}
                sizes="(min-width: 768px) 100vw, 160vw"
                className={cn(
                  "object-cover transition-[opacity,scale] duration-[1200ms,7000ms] motion-reduce:transition-none",
                  s.position,
                  i === active ? "scale-100 opacity-100" : "scale-108 opacity-0"
                )}
              />
            )
        )}
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(#1c0f08a6,transparent_16%,#1c0f0899_30%,#1c0f08_54%)] md:bg-[linear-gradient(#1c0f08b3,transparent_20%,transparent_55%,#1c0f08),linear-gradient(90deg,#1c0f08f2,#1c0f08b3_42%,transparent_72%)]"
      />
      <div className="container-page relative pt-28 pb-12 sm:pb-20">
        <h1 className="max-w-[6em] font-display text-[clamp(3.75rem,11vw,10rem)] leading-[0.86] font-extrabold">
          À&nbsp;vous le&nbsp;métier. À&nbsp;nous le&nbsp;reste.
        </h1>
        <p className="mt-6 max-w-[31em] text-lg leading-normal sm:text-xl">
          Votre site, vos factures, vos rendez-vous et vos clients dans une
          seule application, qui se manie debout, d&apos;une main.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="xl">
            <a href={`${APP_URL}/auth/signup`}>Créer mon compte gratuit</a>
          </Button>
          <Button
            asChild
            size="xl"
            className="bg-white/12 text-foreground ring-2 ring-foreground ring-inset backdrop-blur-sm hover:bg-white/20"
          >
            <a href="#journee">Vivre une journée</a>
          </Button>
        </div>
        <p className="mt-5 text-muted-foreground">
          Gratuit pour commencer. Sans carte bancaire.
        </p>
        <div
          role="group"
          aria-label="Métiers en photo"
          className="mt-7 -ml-3 flex flex-wrap items-center gap-x-1 pr-20"
        >
          {SCENES.map((s, i) => (
            <button
              key={s.trade}
              type="button"
              data-trade={s.trade}
              aria-pressed={i === active}
              onClick={() => {
                setPlaying(false);
                setActive(i);
              }}
              className={cn(
                "min-h-11 rounded-lg px-3 font-semibold underline-offset-8 transition-colors hover:text-foreground",
                i === active
                  ? "text-foreground underline decoration-action decoration-[3px]"
                  : "text-muted-foreground"
              )}
            >
              {s.label}
            </button>
          ))}
          <button
            type="button"
            aria-label={playing ? "Mettre le défilement en pause" : "Relancer le défilement"}
            onClick={() => setPlaying((p) => !p)}
            className="grid size-11 place-items-center rounded-lg text-muted-foreground hover:text-foreground"
          >
            {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
          </button>
        </div>
      </div>
    </section>
  );
}
