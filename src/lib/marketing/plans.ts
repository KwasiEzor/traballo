export type PlanId = "free" | "pro" | "business";

export interface Plan {
  id: PlanId;
  name: string;
  tagline: string;
  priceMonthly: number;
  priceYearly: number; // per month, billed yearly
  cta: string;
  featured?: boolean;
  highlights: string[];
}

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    tagline: "Pour se lancer et être visible en ligne.",
    priceMonthly: 0,
    priceYearly: 0,
    cta: "Créer mon compte",
    highlights: [
      "Site web à votre métier",
      "Adresse votre-nom.traballo.pro",
      "10 factures par mois",
      "Carnet de clients illimité",
      "Boutons d'appel et WhatsApp",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "Pour gérer toute l'activité au même endroit.",
    priceMonthly: 29,
    priceYearly: 24,
    cta: "Essayer Pro",
    featured: true,
    highlights: [
      "Tout le plan Free",
      "Factures illimitées",
      "Relances de paiement automatiques",
      "Rappels de rendez-vous par e-mail",
      "Galerie, avis et horaires sur le site",
      "Sans la marque Traballo",
    ],
  },
  {
    id: "business",
    name: "Business",
    tagline: "Pour ne plus rater une demande, même la nuit.",
    priceMonthly: 49,
    priceYearly: 39,
    cta: "Passer à Business",
    highlights: [
      "Tout le plan Pro",
      "Assistant qui répond sur votre site",
      "Demandes transmises par e-mail",
      "Réponses dans votre ton",
    ],
  },
];

export function planById(id: PlanId): Plan {
  return PLANS.find((p) => p.id === id) ?? PLANS[0];
}

export interface FeatureRow {
  label: string;
  free: string | boolean;
  pro: string | boolean;
  business: string | boolean;
}

export interface FeatureGroup {
  title: string;
  rows: FeatureRow[];
}

export const FEATURE_MATRIX: FeatureGroup[] = [
  {
    title: "Site web",
    rows: [
      { label: "Site à votre métier", free: true, pro: true, business: true },
      { label: "Adresse votre-nom.traballo.pro", free: true, pro: true, business: true },
      { label: "Boutons d'appel et WhatsApp", free: true, pro: true, business: true },
      { label: "Galerie, avis et horaires", free: false, pro: true, business: true },
      { label: "Marque Traballo", free: "Affichée", pro: "Retirée", business: "Retirée" },
    ],
  },
  {
    title: "Factures et clients",
    rows: [
      { label: "Carnet de clients", free: "Illimité", pro: "Illimité", business: "Illimité" },
      { label: "Factures par mois", free: "10", pro: "Illimité", business: "Illimité" },
      { label: "Relances automatiques", free: false, pro: true, business: true },
    ],
  },
  {
    title: "Rendez-vous et messages",
    rows: [
      { label: "Agenda", free: true, pro: true, business: true },
      { label: "Rappels par e-mail au client", free: false, pro: true, business: true },
      { label: "Assistant sur votre site", free: false, pro: false, business: true },
    ],
  },
];
