import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Sparks } from "@/components/marketing/sparks";
import { APP_URL } from "@/lib/marketing/nav";

/**
 * Full-screen opening, pulled under the sticky header. Text and photo are
 * there at first paint: only the sparks and the slow drift move.
 */
export function Hero() {
  return (
    <section className="dark relative -mt-18 flex min-h-[max(100svh,40rem)] items-end overflow-hidden bg-background text-foreground">
      <div className="absolute inset-x-0 top-0 h-[72%] md:h-full">
        <Image
          src="/photos/meuleuse.webp"
          alt="Un artisan découpe du métal à la meuleuse, dans une gerbe d'étincelles"
          fill
          priority
          sizes="(min-width: 768px) 100vw, 160vw"
          className="photo-drift object-cover object-[47%_50%] md:object-[58%_50%]"
        />
        <Sparks x={0.62} y={0.62} className="absolute inset-0 hidden size-full md:block" />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(#1c0f0880,transparent_30%,#1c0f08_71%)] md:bg-[linear-gradient(#1c0f0899,transparent_18%,transparent_55%,#1c0f08),linear-gradient(90deg,#1c0f08e0,#1c0f0859_48%,transparent_70%)]"
      />
      <div className="container-page relative pt-28 pb-12 sm:pb-20">
        <h1 className="max-w-[7.6em] font-display text-[clamp(3.75rem,11vw,10rem)] leading-[0.86] font-extrabold">
          Vous faites le&nbsp;chantier. On&nbsp;fait le&nbsp;reste.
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
      </div>
    </section>
  );
}
