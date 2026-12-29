import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { TradeValue } from "@/lib/artisan/trades";

const WALL: { trade: TradeValue; label: string; photo: string; className?: string }[] = [
  { trade: "ceramique", label: "Céramiste", photo: "/photos/tournage.webp", className: "col-span-2 lg:row-span-2" },
  { trade: "patisserie", label: "Pâtissière", photo: "/templates/trades/patisserie.webp" },
  { trade: "electricien", label: "Électricien", photo: "/templates/trades/electricien.webp" },
  { trade: "cordonnerie", label: "Maroquinier", photo: "/templates/trades/cordonnerie.webp" },
  { trade: "jardinier", label: "Jardinier", photo: "/templates/trades/jardinier.webp" },
];

/** Every trade gets its site: a wall of people and hands at work. */
export function TradeWall() {
  return (
    <section className="dark bg-background text-foreground">
      <div className="container-page flex flex-wrap items-end justify-between gap-x-12 gap-y-6 py-16 sm:py-24">
        <div>
          <h2 className="title-lg max-w-[10em]">Votre site est prêt avant la fin du café</h2>
          <p className="mt-5 max-w-[34em] text-lg leading-normal text-muted-foreground">
            Donnez votre métier, votre zone et votre couleur. Traballo monte la
            page avec les bonnes prestations, votre numéro bien visible et un
            formulaire de demande.
          </p>
        </div>
        <Button asChild size="lg" variant="helmet">
          <Link href="/fonctionnalites#site">Découvrir le site</Link>
        </Button>
      </div>
      <ul className="grid auto-rows-[12rem] grid-cols-2 sm:auto-rows-[18rem] lg:grid-cols-4">
        {WALL.map((t) => (
          <li
            key={t.trade}
            data-trade={t.trade}
            className={cn("group relative overflow-hidden", t.className)}
          >
            <Image
              src={t.photo}
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1c0f08cc] to-transparent to-45%" />
            <span className="absolute bottom-3.5 left-5 font-display text-3xl font-extrabold sm:text-4xl">
              {t.label}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
