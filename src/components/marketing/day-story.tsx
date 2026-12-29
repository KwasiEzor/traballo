"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    time: "7 h 30",
    dateTime: "07:30",
    photo: "/photos/atelier-matin.webp",
    title: "L'atelier s'éveille",
    text: "Votre journée est déjà prête : les chantiers, les adresses, les numéros. Un geste et l'itinéraire démarre.",
    card: {
      label: "Premier chantier, 9 h",
      value: "Remplacer l'escalier",
      detail: "Mme Bernard, 14 rue des Tilleuls",
      action: "Itinéraire",
    },
  },
  {
    time: "11 h",
    dateTime: "11:00",
    photo: "/photos/etabli-rabot.webp",
    title: "La facture part avec les copeaux",
    text: "Le travail est fini, le client est devant vous. Vous ajoutez les lignes, il reçoit le PDF par e-mail.",
    card: {
      label: "Facture pour Mme Bernard",
      value: "1 754,50 €",
      detail: "Pose et fournitures, TVA comprise",
      action: "Envoyer",
    },
  },
  {
    time: "16 h",
    dateTime: "16:00",
    photo: "/photos/rabot.webp",
    title: "On relance, pas vous",
    text: "Une facture traîne ? Le rappel part tout seul, poliment, à votre nom. Vous gardez les mains sur l'ouvrage.",
    card: {
      label: "Syndic Bellevue",
      value: "8 jours de retard",
      detail: "Rappel envoyé hier matin",
      action: "Marquer payée",
    },
  },
  {
    time: "21 h",
    dateTime: "21:00",
    photo: "/photos/forge-nuit.webp",
    title: "Le rideau est baissé, pas votre site",
    text: "Un visiteur écrit. L'assistant répond dans votre ton, ne promet jamais un prix ferme et vous transmet son numéro.",
    note: "Assistant inclus dans le plan Business.",
    chat: [
      { visitor: true, text: "Bonjour, vous réparez les portails ?" },
      { visitor: false, text: "Oui ! Laissez-moi votre nom et votre numéro, je transmets à Jean." },
      { visitor: true, text: "Paolo Rossi, 0470 55 50 12" },
    ],
  },
];

type Step = (typeof STEPS)[number];

/** Decorative extract of the app, one per moment of the day. */
function StepCard({ step }: { step: Step }) {
  return (
    <div
      aria-hidden="true"
      className="w-full max-w-[24.5rem] rounded-3xl bg-[#fff3e2] p-5 text-[#2a1609] shadow-xl sm:p-6 lg:justify-self-end"
    >
      {step.card && (
        <>
          <p>{step.card.label}</p>
          <p className="my-1 font-display text-[2.5rem] leading-none font-extrabold">{step.card.value}</p>
          <p>{step.card.detail}</p>
          <p className="mt-4 flex h-13 items-center justify-center rounded-xl bg-action font-bold text-action-foreground">
            {step.card.action}
          </p>
        </>
      )}
      {step.chat && (
        <>
          <p>Sur votre site</p>
          {step.chat.map((m) => (
            <p
              key={m.text}
              className={cn(
                "mt-2.5 w-fit max-w-[88%] rounded-2xl px-4 py-3 leading-snug",
                m.visitor ? "bg-white" : "ml-auto bg-[#ffb27d]"
              )}
            >
              {m.text}
            </p>
          ))}
        </>
      )}
    </div>
  );
}

/**
 * The product told through one working day: the photo stays pinned and
 * dissolves into the next as each moment scrolls past.
 */
export function DayStory() {
  const [active, setActive] = React.useState(0);
  const listRef = React.useRef<HTMLOListElement>(null);

  React.useEffect(() => {
    const items = [...(listRef.current?.children ?? [])];
    // The step crossing the middle of the screen is the one being read.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(items.indexOf(entry.target));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="journee" className="dark relative bg-background text-foreground">
      <h2 className="sr-only">Une journée avec Traballo</h2>
      <div aria-hidden="true" className="sticky top-0 h-svh overflow-hidden">
        {STEPS.map((step, i) => (
          <Image
            key={step.photo}
            src={step.photo}
            alt=""
            fill
            sizes="100vw"
            className={cn(
              "object-cover transition-[opacity,transform] duration-[900ms,5000ms] motion-reduce:transition-none",
              i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"
            )}
          />
        ))}
        <div className="absolute inset-0 bg-[#1c0f08b0] md:bg-transparent md:bg-[linear-gradient(90deg,#1c0f08eb,#1c0f0894_45%,#1c0f0826)]" />
      </div>
      <ol ref={listRef} className="relative -mt-[100svh]">
        {STEPS.map((step) => (
          <li key={step.time} className="flex min-h-svh items-center py-24">
            <div className="container-page grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <time
                  dateTime={step.dateTime}
                  className="block font-display text-[clamp(5.5rem,15vw,13.5rem)] leading-[0.8] font-extrabold text-action"
                >
                  {step.time}
                </time>
                <h3 className="mt-5 text-[clamp(2.4rem,5vw,4.25rem)] leading-[0.95] font-extrabold">
                  {step.title}
                </h3>
                <p className="mt-4 max-w-[29em] text-lg leading-normal sm:text-xl">{step.text}</p>
                {step.note && <p className="mt-3 text-muted-foreground">{step.note}</p>}
              </div>
              <StepCard step={step} />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
