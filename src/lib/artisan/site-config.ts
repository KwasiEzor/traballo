import { z } from "zod";
import {
  TEMPLATES,
  MOVABLE_SECTIONS,
  PREMIUM_SECTIONS,
  getTemplate,
  isPremiumPlan,
  type SectionKey,
  type TemplateId,
} from "@/lib/artisan/templates";
import { servicesFor, type PublicSite } from "@/lib/artisan/site-data";
import { isWorkshopTrade } from "@/lib/artisan/trades";
import {
  SOCIAL_PLATFORMS,
  normalizeSocialUrl,
  type SocialPlatform,
  type SocialLink,
} from "@/lib/artisan/social";

/* --------------------------------- types --------------------------------- */

export interface ServiceItem {
  title: string;
  text: string;
}
export interface ReviewItem {
  name: string;
  text: string;
  rating?: number;
}
export interface HourRow {
  label: string;
  value: string;
}

export interface SectionContent {
  hero?: { eyebrow?: string; headline?: string; subhead?: string; image?: string };
  services?: { title?: string; items?: ServiceItem[] };
  about?: { title?: string; body?: string };
  gallery?: { title?: string; images?: string[] };
  zones?: { title?: string; items?: string[] };
  map?: {
    title?: string;
    note?: string;
    /** From the geocoded profile address — not user-editable. */
    lat?: number;
    lng?: number;
    address?: string;
  };
  reviews?: { title?: string; items?: ReviewItem[] };
  hours?: { title?: string; note?: string; days?: HourRow[] };
  trust?: { title?: string; items?: ServiceItem[] };
  cta?: { title?: string; body?: string };
  contact?: { title?: string; body?: string };
}

export interface ChromeConfig {
  logoUrl?: string;
  showPhone?: boolean;
  ctaLabel?: string;
  footerTagline?: string;
  hideBadge?: boolean;
  /** Floating "call" button (bottom-right). Default on. */
  showCallButton?: boolean;
  /** Floating WhatsApp button (bottom-right). Default on. */
  showWhatsappButton?: boolean;
  /** Per-network profile URLs. A network is shown iff its URL is set. */
  social?: Partial<Record<SocialPlatform, string>>;
}

/** Stored verbatim in sites.sections (jsonb). All fields optional. */
export interface StoredSiteConfig {
  template?: TemplateId;
  order?: SectionKey[];
  disabled?: SectionKey[];
  content?: SectionContent;
  chrome?: ChromeConfig;
}

export interface ResolvedSection {
  key: SectionKey;
  content: NonNullable<SectionContent[keyof SectionContent]>;
}

export interface ResolvedChrome {
  logoUrl?: string;
  showPhone: boolean;
  ctaLabel: string;
  footerTagline?: string;
  showBadge: boolean;
  showCallButton: boolean;
  showWhatsappButton: boolean;
  social: SocialLink[];
}

export interface ResolvedSiteConfig {
  templateId: TemplateId;
  /** true when the artisan picked a premium template but is on the free plan. */
  downgraded: boolean;
  premiumLocked: boolean;
  chrome: ResolvedChrome;
  sections: ResolvedSection[];
}

/* ------------------------------- validation ------------------------------ */

const serviceItem = z.object({
  title: z.string().trim().max(80),
  text: z.string().trim().max(280),
});
const reviewItem = z.object({
  name: z.string().trim().max(80),
  text: z.string().trim().max(400),
  rating: z.number().int().min(1).max(5).optional(),
});
const hourRow = z.object({
  label: z.string().trim().max(24),
  value: z.string().trim().max(40),
});

/** Only Vercel Blob URLs are storable — feeds next/image, so lock the host. */
const blobUrl = z
  .string()
  .trim()
  .max(400)
  .regex(
    /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\/.+/i,
    "Image invalide."
  );

export const siteConfigSchema = z.object({
  template: z.enum(["standard", "epure", "signature"]).optional(),
  order: z.array(z.string()).optional(),
  disabled: z.array(z.string()).optional(),
  chrome: z
    .object({
      logoUrl: blobUrl.optional(),
      showPhone: z.boolean().optional(),
      ctaLabel: z.string().trim().max(28).optional(),
      footerTagline: z.string().trim().max(160).optional(),
      hideBadge: z.boolean().optional(),
      showCallButton: z.boolean().optional(),
      showWhatsappButton: z.boolean().optional(),
      social: z
        .object({
          facebook: z.string().trim().max(300).optional(),
          instagram: z.string().trim().max(300).optional(),
          linkedin: z.string().trim().max(300).optional(),
          tiktok: z.string().trim().max(300).optional(),
          youtube: z.string().trim().max(300).optional(),
          google: z.string().trim().max(300).optional(),
        })
        .optional(),
    })
    .optional(),
  content: z
    .object({
      hero: z
        .object({
          eyebrow: z.string().trim().max(80).optional(),
          headline: z.string().trim().max(120).optional(),
          subhead: z.string().trim().max(320).optional(),
          image: blobUrl.optional(),
        })
        .optional(),
      gallery: z
        .object({
          title: z.string().trim().max(80).optional(),
          images: z.array(blobUrl).max(18).optional(),
        })
        .optional(),
      services: z
        .object({
          title: z.string().trim().max(80).optional(),
          items: z.array(serviceItem).max(9).optional(),
        })
        .optional(),
      about: z
        .object({
          title: z.string().trim().max(80).optional(),
          body: z.string().trim().max(1200).optional(),
        })
        .optional(),
      zones: z
        .object({
          title: z.string().trim().max(80).optional(),
          items: z.array(z.string().trim().max(60)).max(30).optional(),
        })
        .optional(),
      map: z
        .object({
          title: z.string().trim().max(80).optional(),
          note: z.string().trim().max(200).optional(),
        })
        .optional(),
      reviews: z
        .object({
          title: z.string().trim().max(80).optional(),
          items: z.array(reviewItem).max(12).optional(),
        })
        .optional(),
      hours: z
        .object({
          title: z.string().trim().max(80).optional(),
          note: z.string().trim().max(200).optional(),
          days: z.array(hourRow).max(7).optional(),
        })
        .optional(),
      trust: z
        .object({
          title: z.string().trim().max(80).optional(),
          items: z.array(serviceItem).max(4).optional(),
        })
        .optional(),
      cta: z
        .object({
          title: z.string().trim().max(120).optional(),
          body: z.string().trim().max(280).optional(),
        })
        .optional(),
      contact: z
        .object({
          title: z.string().trim().max(80).optional(),
          body: z.string().trim().max(280).optional(),
        })
        .optional(),
    })
    .optional(),
});

/* -------------------------------- defaults ------------------------------- */

function firstName(name: string) {
  return name.trim().split(/\s+/)[0] || name;
}

function zonesFrom(site: PublicSite, area: string): string[] {
  const raw = site.address?.split("·").pop()?.trim() || area;
  // "Lyon, Villeurbanne, Caluire" -> a chip per town.
  // "Lyon et périphérie (20 km)" -> kept as one chip.
  const parts = raw
    .split(/[,;/]/)
    .map((p) => p.trim())
    .filter((p) => p.length > 1);
  return parts.length > 1 ? parts.slice(0, 12) : [raw];
}

const DEFAULT_HOURS: HourRow[] = [
  { label: "Lundi – Vendredi", value: "8 h – 18 h" },
  { label: "Samedi", value: "Sur rendez-vous" },
  { label: "Dimanche", value: "Fermé" },
];

const DEFAULT_TRUST: ServiceItem[] = [
  {
    title: "Réactivité",
    text: "Réponse rapide à votre demande, intervention planifiée sans délai inutile.",
  },
  {
    title: "Travail garanti",
    text: "Prestations réalisées dans les règles de l'art, facture conforme.",
  },
  {
    title: "Clients satisfaits",
    text: "Une relation de confiance construite client après client.",
  },
];

const WORKSHOP_TRUST: ServiceItem[] = [
  { title: "À l'écoute", text: "Votre demande est étudiée avec vous, sans jargon." },
  { title: "Fait avec soin", text: "Chaque réalisation est vérifiée avant de vous être remise." },
  { title: "Clients satisfaits", text: "Une relation de confiance construite client après client." },
];

/** Defaults that differ when the client comes to the artisan. */
function workshopContent(
  key: SectionKey,
  site: PublicSite
): ResolvedSection["content"] | null {
  const name = firstName(site.ownerName);
  switch (key) {
    case "hero":
      return {
        eyebrow: site.tradeLabel,
        headline: `${site.businessName}, le savoir-faire près de chez vous`,
        subhead: "Une envie, une question, un rendez-vous ? Écrivez-nous ou appelez, nous vous répondons rapidement.",
      };
    case "about":
      return {
        title: "À propos",
        body: `${name} vous accueille chez ${site.businessName}. Chaque demande est écoutée, préparée et réalisée avec soin, dans le respect du métier.`,
      };
    case "hours":
      return {
        title: "Horaires",
        note: "Appelez-nous avant de passer, nous vous réservons un moment.",
        days: DEFAULT_HOURS,
      };
    case "trust":
      return { title: "", items: WORKSHOP_TRUST };
    case "cta":
      return {
        title: "Une envie ? Parlons-en.",
        body: `${name} vous répond rapidement et convient d'un moment avec vous.`,
      };
    case "contact":
      return {
        title: "Écrivez-nous",
        body: `Dites-nous ce que vous cherchez, ${name} vous recontacte rapidement.`,
      };
    default:
      return null;
  }
}

function defaultContent(
  key: SectionKey,
  site: PublicSite,
  area: string
): ResolvedSection["content"] {
  const workshop = isWorkshopTrade(site.tradeType) && workshopContent(key, site);
  if (workshop) return workshop;

  const t = site.tradeLabel.toLowerCase();
  switch (key) {
    case "hero":
      return {
        eyebrow: `${site.tradeLabel} · ${area}`,
        headline: `${site.businessName}, votre ${t} de confiance`,
        subhead: `Intervention soignée, devis gratuit, délais respectés. Contactez-nous pour toute demande à ${area}.`,
      };
    case "services":
      return { title: "Nos prestations", items: servicesFor(site.tradeType) };
    case "about":
      return {
        title: "À propos",
        body: `${site.businessName} met son savoir-faire de ${t} à votre service à ${area}. Chaque intervention est réalisée avec soin, dans les règles de l'art et dans les délais convenus. ${firstName(site.ownerName)} vous accompagne du devis à la fin des travaux.`,
      };
    case "gallery":
      return { title: "Nos réalisations", images: [] };
    case "zones":
      return { title: "Zones d'intervention", items: zonesFrom(site, area) };
    case "map":
      return {
        title: "Où nous trouver",
        lat: site.latitude ?? undefined,
        lng: site.longitude ?? undefined,
        address: site.address ?? undefined,
      };
    case "reviews":
      return { title: "Ce que disent nos clients", items: [] };
    case "hours":
      return {
        title: "Horaires",
        note: "Urgences possibles en dehors de ces horaires — appelez-nous.",
        days: DEFAULT_HOURS,
      };
    case "trust":
      return { title: "", items: DEFAULT_TRUST };
    case "cta":
      return {
        title: "Un projet en tête ? Parlons-en.",
        body: `Devis gratuit et réponse rapide. ${firstName(site.ownerName)} vous recontacte pour faire le point.`,
      };
    case "contact":
      return {
        title: "Parlons de votre projet",
        body: `Décrivez votre besoin, ${firstName(site.ownerName)} vous recontacte rapidement avec un devis.`,
      };
  }
}

/* -------------------------------- resolve -------------------------------- */

/** True when a section has enough content to be worth rendering publicly. */
function hasContent(key: SectionKey, c: Record<string, unknown>): boolean {
  if (key === "reviews") return ((c.items as unknown[]) ?? []).length > 0;
  if (key === "gallery") return ((c.images as unknown[]) ?? []).length > 0;
  if (key === "map")
    return typeof c.lat === "number" && typeof c.lng === "number";
  return true;
}

export function resolveSiteConfig(
  site: PublicSite,
  area: string,
  plan: string | null | undefined,
  raw: unknown
): ResolvedSiteConfig {
  const stored: StoredSiteConfig =
    raw && typeof raw === "object" ? (raw as StoredSiteConfig) : {};

  const wanted = getTemplate(stored.template ?? site.templateId);
  const paid = isPremiumPlan(plan);
  const downgraded = wanted.tier === "premium" && !paid;
  const template = downgraded ? TEMPLATES[0] : wanted;

  const storedOrder = (stored.order ?? []).filter((k) =>
    MOVABLE_SECTIONS.includes(k as SectionKey)
  ) as SectionKey[];
  const hasConfig = storedOrder.length > 0 || (stored.disabled?.length ?? 0) > 0;

  // Full ordered list; disabled set. For sites with no stored config,
  // default to the (chosen) template's section set.
  const order: SectionKey[] = [
    ...storedOrder,
    ...MOVABLE_SECTIONS.filter((k) => !storedOrder.includes(k)),
  ];
  const disabled = new Set<SectionKey>(
    hasConfig
      ? ((stored.disabled ?? []) as SectionKey[])
      : MOVABLE_SECTIONS.filter((k) => !template.defaultOrder.includes(k))
  );

  const content = stored.content ?? {};

  const build = (key: SectionKey): ResolvedSection => {
    const base = defaultContent(key, site, area) as Record<string, unknown>;
    const over = (content[key] ?? {}) as Record<string, unknown>;
    const merged: Record<string, unknown> = { ...base };
    for (const [k, v] of Object.entries(over)) {
      if (v === undefined || v === null) continue;
      if (typeof v === "string" && v.trim() === "") continue;
      if (Array.isArray(v) && v.length === 0) continue;
      merged[k] = v;
    }
    return { key, content: merged as ResolvedSection["content"] };
  };

  const middle = order
    .filter((k) => {
      if (disabled.has(k)) return false;
      if (PREMIUM_SECTIONS.includes(k) && !paid) return false;
      return true;
    })
    .map(build)
    .filter((s) => hasContent(s.key, s.content as Record<string, unknown>));

  const ch = stored.chrome ?? {};
  const chrome: ResolvedChrome = {
    logoUrl: ch.logoUrl || undefined,
    showPhone: ch.showPhone !== false,
    ctaLabel: ch.ctaLabel?.trim() || (isWorkshopTrade(site.tradeType) ? "Nous contacter" : "Devis gratuit"),
    footerTagline: ch.footerTagline?.trim() || undefined,
    // "Créé avec Traballo" — removable only on a paid plan (white-label).
    showBadge: !(ch.hideBadge && paid),
    showCallButton: ch.showCallButton !== false,
    showWhatsappButton: ch.showWhatsappButton !== false,
    social: SOCIAL_PLATFORMS.flatMap((platform) => {
      const url = normalizeSocialUrl(ch.social?.[platform]);
      return url ? [{ platform, url }] : [];
    }),
  };

  return {
    templateId: template.id,
    downgraded,
    premiumLocked: !paid,
    chrome,
    sections: [build("hero"), ...middle, build("contact")],
  };
}
