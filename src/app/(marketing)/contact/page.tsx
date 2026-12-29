import type { Metadata } from "next";
import Link from "next/link";
import {
  Mail,
  MessageSquare,
  Clock,
  LifeBuoy,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { Section } from "@/components/marketing/section";
import { PageHero } from "@/components/marketing/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { turnstileSiteKey } from "@/lib/security/turnstile";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Une question sur Traballo, la facturation électronique ou une migration ? Écrivez-nous, on répond sous un jour ouvré.",
};

const CHANNELS = [
  {
    icon: Mail,
    title: "E-mail",
    value: "contact@traballo.pro",
    text: "Questions commerciales ou générales.",
  },
  {
    icon: LifeBuoy,
    title: "Support client",
    value: "aide@traballo.pro",
    text: "Réservé aux utilisateurs. Réponse < 48 h (Pro) ou < 24 h (Business).",
  },
  {
    icon: MessageSquare,
    title: "Données personnelles",
    value: "privacy@traballo.pro",
    text: "Exercice de vos droits RGPD.",
  },
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>;
}) {
  const siteKey = turnstileSiteKey();
  const { topic } = await searchParams;

  return (
    <>
      <PageHero
        title="Parlons de votre activité"
        lede="Vous hésitez encore, vous changez d'outil ou vous avez une question précise ? On vous répond en français, sans script commercial."
        photo="/photos/peintre.webp"
        photoPosition="80% 40%"
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Left rail */}
          <Reveal className="space-y-4">
            {CHANNELS.map((c) => (
              <a
                key={c.title}
                href={`mailto:${c.value}`}
                className="hover-lift group flex gap-4 rounded-2xl bg-card p-5"
              >
                <c.icon className="mt-0.5 size-6 shrink-0 text-primary" />
                <div className="min-w-0">
                  <div className="flex items-center gap-1 font-display text-lg font-bold text-foreground">
                    {c.title}
                    <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <div className="mt-0.5 truncate font-semibold text-primary">
                    {c.value}
                  </div>
                  <p className="mt-1 text-[15px] text-muted-foreground text-pretty">
                    {c.text}
                  </p>
                </div>
              </a>
            ))}

            <div className="space-y-2 rounded-2xl bg-muted p-5 text-[15px] text-muted-foreground">
              <div className="flex items-center gap-2">
                <Clock className="size-4 text-primary" />
                Réponse sous un jour ouvré, du lundi au vendredi.
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="size-4 text-primary" />
                Données et support basés dans l&apos;Union européenne.
              </div>
            </div>

            <p className="px-1 text-sm text-muted-foreground">
              Vous cherchez une réponse rapide ? La{" "}
              <Link
                href="/#faq"
                className="font-medium text-primary hover:underline"
              >
                foire aux questions
              </Link>{" "}
              couvre l&apos;essentiel.
            </p>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1}>
            <div className="rounded-3xl bg-card p-6 sm:p-9">
              <ContactForm turnstileSiteKey={siteKey} defaultTopic={topic} />
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
