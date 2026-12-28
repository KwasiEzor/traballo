import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

/** Yellow band: the artisan's public site, ready within minutes. */
export function SiteBand() {
  return (
    <section className="bg-helmet text-helmet-foreground">
      <div className="container-page grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <h2 className="title-lg">Votre site est prêt avant la fin du café</h2>
          <p className="mt-5 max-w-[32em] text-lg leading-normal">
            Donnez votre métier, votre zone et votre couleur. Traballo monte la
            page avec les bonnes prestations, votre numéro bien visible et un
            formulaire de demande.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-7 bg-[#1d1b18] text-white hover:bg-[#1d1b18]/85"
          >
            <Link href="/fonctionnalites#site">Découvrir le site</Link>
          </Button>
        </Reveal>

        <Reveal delay={0.1} y={32}>
          <div
            aria-hidden="true"
            className="overflow-hidden rounded-2xl bg-white text-[#1d1b18] shadow-xl"
          >
            <div className="flex items-center justify-between gap-3 px-5 py-3.5">
              <span className="font-bold">Plomberie Dupont</span>
              <span className="rounded-md bg-[#0f5a43] px-4 py-2.5 text-[15px] font-semibold text-white">
                Demander un devis
              </span>
            </div>
            <div className="relative h-56 sm:h-64">
              <Image
                src="/templates/trades/plombier.webp"
                alt=""
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover object-[60%_4%]"
              />
            </div>
            <div className="px-5 py-4">
              <p className="font-display text-2xl font-bold">Plombier à Charleroi</p>
              <p className="text-[15px] text-[#615a50]">plomberie-dupont.traballo.pro</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
