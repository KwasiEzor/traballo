import Image from "next/image";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

const ROWS = [
  { title: "Mme Lambert", detail: "Vous écrit depuis le site", action: "Lire" },
  { title: "Syndic Bellevue", detail: "1 040,60 € à relancer", action: "Relancer" },
];

/** Decorative preview of the artisan's home screen. */
function PhonePreview() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto w-full max-w-[21rem] rounded-[2.75rem] bg-[#17100b] p-2.5 shadow-xl"
    >
      <div className="overflow-hidden rounded-[2.2rem] bg-[#faf1e4] text-[15px] text-[#23140b]">
        <div className="relative h-52 text-[#fff0dc]">
          <Image src="/photos/essayage.webp" alt="" fill sizes="340px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1c0f08e6] to-transparent" />
          <div className="absolute inset-x-5 bottom-4">
            <p>Bonjour Jean, à 9 h</p>
            <p className="font-display text-3xl leading-none font-extrabold">Essayage du costume</p>
            <p>M. Dubois, Charleroi</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 px-3.5 pt-3.5 text-center font-bold">
          <span className="rounded-xl bg-action py-3 text-action-foreground">Itinéraire</span>
          <span className="rounded-xl bg-black/6 py-3">Appeler</span>
        </div>
        {ROWS.map((r) => (
          <div key={r.title} className="mx-3.5 mt-2.5 flex items-center justify-between gap-3 rounded-2xl bg-white p-3">
            <span className="min-w-0">
              <span className="block font-bold">{r.title}</span>
              <span className="block truncate text-sm text-[#6a5443]">{r.detail}</span>
            </span>
            <span className="rounded-lg bg-helmet px-3 py-2 text-sm font-bold text-helmet-foreground">{r.action}</span>
          </div>
        ))}
        <div className="mt-4 flex items-center justify-around bg-white px-1 pt-2.5 pb-4 text-xs font-semibold">
          <span>Accueil</span>
          <span>Agenda</span>
          <span className="grid size-11 place-items-center rounded-2xl bg-action text-action-foreground">
            <Plus className="size-5" />
          </span>
          <span>Factures</span>
          <span>Clients</span>
        </div>
      </div>
    </div>
  );
}

/** Orange band: the application itself, in the artisan's hand. */
export function AppBand() {
  return (
    <section className="bg-action text-action-foreground">
      <div className="container-page grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="font-display text-[clamp(3.1rem,8vw,7.25rem)] leading-[0.88] font-extrabold">
            Tout l&apos;atelier dans la poche
          </h2>
          <p className="mt-6 max-w-[28em] text-lg leading-normal font-medium sm:text-xl">
            Le prochain rendez-vous en grand, puis ce qui attend une réponse. De
            gros boutons, lisibles d&apos;un coup d&apos;œil, faciles d&apos;une main.
          </p>
        </div>
        <Reveal y={32}>
          <PhonePreview />
        </Reveal>
      </div>
    </section>
  );
}
