import type { Metadata } from "next";
import Link from "next/link";
import {
  Heart,
  Compass,
  Lock,
  Zap,
  Ear,
  FlaskConical,
  Rocket,
  ArrowRight,
} from "lucide-react";
import { Section, SectionIntro } from "@/components/marketing/section";
import { CtaBand } from "@/components/marketing/cta-band";
import { PageHero } from "@/components/marketing/page-hero";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { Button } from "@/components/ui/button";
import { APP_URL } from "@/lib/marketing/nav";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Traballo outille les artisans francophones qui font un travail excellent mais que le numérique désavantage. Notre mission, nos valeurs, notre approche.",
};

const VALUES = [
  {
    icon: Heart,
    title: "La dignité du travail bien fait",
    text: "Nos utilisateurs sont des experts de leur métier. L'outil doit être à leur service, jamais l'inverse. Rien dans Traballo ne suppose que vous avez du temps à perdre.",
  },
  {
    icon: Compass,
    title: "Simple par défaut",
    text: "Chaque écran est pensé pour quelqu'un qui n'aime pas les logiciels. Gros boutons, français clair, zéro jargon, une action évidente par page.",
  },
  {
    icon: Lock,
    title: "Vos données restent les vôtres",
    text: "Hébergement en Europe, isolation stricte entre comptes, export complet en un clic. On construit la fidélité par l'utilité, pas par la contrainte.",
  },
  {
    icon: Zap,
    title: "Conforme dès le premier jour",
    text: "La facturation électronique devient obligatoire. Plutôt que d'ajouter une couche de complexité, on l'absorbe : vous facturez normalement, le format est géré.",
  },
];

const MARKET = [
  { value: 1_000_000, prefix: "≈ ", label: "artisans inscrits en France (INSEE)" },
  { value: 440_000, prefix: "≈ ", label: "établissements artisanaux hors bâtiment en France (Insee, 2023)" },
  {
    value: 400_000,
    prefix: "≈ ",
    label: "cibles qualifiées sur le marché adressable FR + BE",
  },
];

const APPROACH = [
  {
    icon: Ear,
    title: "On écoute le terrain",
    text: "On passe du temps avec des plombiers, des électriciens, des entreprises de nettoyage. On regarde comment ils travaillent vraiment, pas comment on imagine qu'ils travaillent.",
  },
  {
    icon: FlaskConical,
    title: "On teste chaque écran",
    text: "Aucune fonctionnalité ne sort sans avoir été mise entre les mains d'un artisan. Si l'action n'est pas évidente en trois secondes, on recommence.",
  },
  {
    icon: Rocket,
    title: "On livre, puis on ajuste",
    text: "Des mises à jour fréquentes, guidées par les retours d'usage. Le produit s'améliore avec vous, à un rythme que vous n'avez pas à suivre.",
  },
];

export default function AProposPage() {
  return (
    <>
      <PageHero
        title="Le numérique fait pour ceux qui font"
        lede="Traballo réunit le site web, les factures, les rendez-vous et l'assistant dans une seule application, de 0 à 49 € par mois, sans compétence technique."
        photo="/photos/artisan-regard.webp"
        photoPosition="50% 14%"
      >
        <Button asChild size="xl">
          <a href={`${APP_URL}/auth/signup`}>Créer mon compte gratuit</a>
        </Button>
      </PageHero>

      {/* Le nom */}
      <section className="bg-helmet text-helmet-foreground">
        <Reveal className="container-page grid gap-6 py-14 sm:py-20 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <p className="title-lg">
            traballo <span className="font-sans text-xl font-medium tracking-normal">n. m.</span>
          </p>
          <p className="max-w-[36em] text-xl leading-normal text-pretty">
            Du galicien et du portugais archaïque. Même racine que travail,
            trabajo, trabalho. Désigne l&apos;ouvrage réalisé de ses mains, et la
            fierté qui va avec.
          </p>
        </Reveal>
      </section>

      {/* Le constat */}
      <Section className="bg-card">
        <div className="mx-auto max-w-3xl">
          <SectionIntro
            align="left" 
            title="Un excellent artisan ne devrait pas perdre un client pour une mauvaise présentation en ligne"
          />
          <div className="mt-8 space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>
              C&apos;est pourtant ce qui arrive tous les jours : un plombier
              irréprochable passe après un concurrent moins bon mais mieux
              référencé. Une entreprise de nettoyage use ses soirées à répondre
              à des messages. Un électricien jongle avec cinq abonnements qui ne
              se parlent pas.
            </p>
            <blockquote className="border-0">
              <p className="font-display text-3xl font-bold leading-tight text-foreground text-pretty">
                Le savoir-faire est là. Ce qui manque, c&apos;est un outil qui ne
                se met pas en travers.
              </p>
            </blockquote>
            <p>
              Traballo existe pour combler cet écart — sans transformer
              l&apos;artisan en gestionnaire de logiciels.
            </p>
          </div>
        </div>
      </Section>

      {/* Valeurs */}
      <Section>
        <SectionIntro  title="Nos partis pris" />
        <RevealGroup className="mt-9 grid gap-6 md:grid-cols-2">
          {VALUES.map((v) => (
            <RevealItem key={v.title}>
              <article className="h-full rounded-3xl bg-card p-7">
                <v.icon className="size-7 text-primary" />
                <h3 className="mt-5 text-xl font-bold">{v.title}</h3>
                <p className="mt-2 leading-normal text-muted-foreground text-pretty">{v.text}</p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* Marché */}
      <Section className="bg-card">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <SectionIntro
            align="left" 
            title="Un créneau que personne n'occupe"
            lede="Des centaines de milliers de professionnels, un calendrier réglementaire qui se resserre, et aucune offre pensée pour eux dans leur langue."
          />
          <RevealGroup className="grid gap-4 sm:grid-cols-2">
            {MARKET.map((s) => (
              <RevealItem key={s.label}>
                <div className="h-full rounded-2xl bg-background p-6">
                  <div className="font-display text-3xl font-extrabold text-foreground">
                    <CountUp value={s.value} prefix={s.prefix} locale="fr-FR" />
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground text-pretty">
                    {s.label}
                  </p>
                </div>
              </RevealItem>
            ))}
            <RevealItem>
              <div className="flex h-full flex-col justify-center rounded-2xl bg-deep p-6 text-deep-foreground">
                <div className="font-display text-3xl font-extrabold">
                  2026 – 2027
                </div>
                <p className="mt-1 text-sm text-deep-muted text-pretty">
                  calendrier d&apos;obligation de la facture électronique (BE
                  puis FR)
                </p>
              </div>
            </RevealItem>
          </RevealGroup>
        </div>
      </Section>

      {/* Notre approche */}
      <Section>
        <SectionIntro 
          title="Construit avec des artisans, pas seulement pour eux"
        />
        <RevealGroup className="mt-9 grid gap-6 md:grid-cols-3">
          {APPROACH.map((step) => (
            <RevealItem key={step.title}>
              <div className="h-full rounded-3xl bg-card p-7">
                <step.icon className="size-7 text-primary" />
                <h3 className="mt-5 text-xl font-bold">
                  {step.title}
                </h3>
                <p className="mt-2 leading-normal text-muted-foreground text-pretty">
                  {step.text}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* Équipe */}
      <Section className="bg-card">
        <Reveal className="max-w-2xl">
          <h2 className="title-lg">
            Une petite équipe, proche du terrain
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            Traballo est construit par des personnes qui parlent régulièrement à
            des artisans et testent chaque écran avec eux. Nous recrutons — si le
            projet vous parle, écrivez-nous.
          </p>
          <div className="mt-8">
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">
                Nous écrire
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </Reveal>
      </Section>

      <CtaBand
        title="Rejoignez les artisans qui ont repris la main"
        subtitle="Créez votre compte gratuitement, gardez-le aussi longtemps que vous voulez."
      />
    </>
  );
}
