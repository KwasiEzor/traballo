import { cn } from "@/lib/utils";
import { Section, SectionIntro } from "@/components/marketing/section";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";

const STEPS = [
  {
    time: "7 h 30",
    title: "Votre journée s'affiche",
    text: "Trois chantiers, les adresses, les numéros. Un geste pour lancer l'itinéraire.",
    className: "bg-helmet text-helmet-foreground",
  },
  {
    time: "9 h",
    title: "On relance à votre place",
    text: "Une facture en retard ? Le rappel part tout seul, à votre nom.",
    className: "bg-background text-foreground",
  },
  {
    time: "11 h",
    title: "La facture part du chantier",
    text: "Vous validez les lignes, votre client la reçoit par e-mail avec le PDF.",
    className: "bg-primary-subtle text-foreground",
  },
  {
    time: "21 h",
    title: "L'assistant répond",
    text: "Un visiteur écrit sur votre site. Vous trouvez sa demande au réveil.",
    className: "bg-deep text-deep-foreground",
  },
];

/** The product told through one working day. */
export function DaySteps() {
  return (
    <Section id="journee" className="bg-card">
      <SectionIntro title="Une journée avec Traballo" />
      <RevealGroup as="ol" className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s) => (
          <RevealItem as="li" key={s.time} className="h-full">
            <div className={cn("flex h-full min-h-56 flex-col rounded-3xl p-6", s.className)}>
              <span className="font-display text-4xl font-extrabold">{s.time}</span>
              <h3 className="mt-auto pt-8 text-xl font-bold leading-tight">{s.title}</h3>
              <p className="mt-2 text-base leading-normal opacity-90">{s.text}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
