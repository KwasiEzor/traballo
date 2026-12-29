import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Sparkles,
  MessagesSquare,
} from "lucide-react";
import { Section, SectionIntro } from "@/components/marketing/section";
import { PricingTiers } from "@/components/marketing/pricing-tiers";
import { FeatureMatrix } from "@/components/marketing/feature-matrix";
import { Faq } from "@/components/marketing/faq";
import { CtaBand } from "@/components/marketing/cta-band";
import { PageHero } from "@/components/marketing/page-hero";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { FAQ_HOME } from "@/lib/marketing/content";

export const metadata: Metadata = {
  title: "Tarifs",
  description:
    "Free pour toujours, Pro à 24 €/mois, Business à 39 €/mois. Site web, factures, rendez-vous et assistant. Sans engagement.",
};

const INCLUDED = [
  {
    icon: MapPin,
    title: "Hébergé en Europe",
    text: "Vos données et celles de vos clients restent sur des serveurs de l'Union européenne. Export complet à tout moment.",
  },
  {
    icon: MessagesSquare,
    title: "Support en français",
    text: "Une équipe qui connaît le métier d'artisan et répond dans un langage clair, sans script.",
  },
  {
    icon: Sparkles,
    title: "Mises à jour incluses",
    text: "Nouvelles fonctionnalités et améliorations : tout arrive sans surcoût.",
  },
];

const PRICING_FAQ = [
  {
    q: "Le plan Free est-il vraiment gratuit et sans limite de durée ?",
    a: "Oui. Le plan Free reste gratuit pour toujours. Il inclut un site web, 10 factures par mois et le carnet de clients. Aucune carte bancaire n'est demandée à l'inscription.",
  },
  {
    q: "Puis-je changer de plan à tout moment ?",
    a: "Oui, dans les deux sens. En cas de passage à un plan supérieur, la différence est calculée au prorata. En cas de rétrogradation, le nouveau tarif s'applique à la prochaine échéance.",
  },
  {
    q: "Comment fonctionne la facturation annuelle ?",
    a: "Vous payez 10 mois pour 12. L'abonnement est réglé en une fois pour l'année et se renouvelle à la date anniversaire. Vous pouvez repasser en mensuel à tout moment.",
  },
  {
    q: "Y a-t-il des frais cachés ?",
    a: "Non. Vous payez le prix affiché, hors taxes, et rien d'autre.",
  },
  ...FAQ_HOME.slice(0, 3),
];

export default function TarifsPage() {
  return (
    <>
      <PageHero
        title="Un prix simple, sans engagement"
        lede="Vous changez de plan ou vous arrêtez quand vous voulez. Aucune carte bancaire à l'inscription."
        photo="/photos/collegues.webp"
        photoPosition="50% 25%"
      />

      <Section className="bg-card">
        <PricingTiers onWhite />
        <p className="mt-6 text-[15px] text-muted-foreground">
          Prix hors taxes. TVA applicable selon votre pays.
        </p>
      </Section>

      <Section className="bg-card pt-0 sm:pt-0">
        <SectionIntro title="Tout comparer" />
        <div className="mt-10">
          <FeatureMatrix />
        </div>
      </Section>

      <Section>
        <SectionIntro title="Dans tous les plans, même le gratuit" />
        <RevealGroup className="mt-9 grid gap-5 md:grid-cols-3">
          {INCLUDED.map((item) => (
            <RevealItem key={item.title} className="h-full rounded-3xl bg-card p-7">
              <item.icon className="size-7 text-primary" />
              <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
              <p className="mt-2 leading-normal text-muted-foreground text-pretty">{item.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* FAQ */}
      <Section className="bg-card">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionIntro
            title="Avant de vous décider"
            lede={
              <>
                Une question spécifique ?{" "}
                <Link
                  href="/contact"
                  className="font-medium text-primary hover:underline"
                >
                  Contactez-nous
                </Link>
                .
              </>
            }
          />
          <Reveal>
            <Faq items={PRICING_FAQ} />
          </Reveal>
        </div>
      </Section>

      <CtaBand
        title="Essayez gratuitement, décidez ensuite"
      />
    </>
  );
}
