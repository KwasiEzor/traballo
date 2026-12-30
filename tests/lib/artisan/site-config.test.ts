import { describe, expect, it } from "vitest";
import { resolveSiteConfig } from "@/lib/artisan/site-config";
import { isBusinessPlan, isPremiumPlan } from "@/lib/artisan/templates";
import type { PublicSite } from "@/lib/artisan/site-data";

function site(plan: PublicSite["plan"]): PublicSite {
  return {
    slug: "x",
    businessName: "X",
    ownerName: "Y",
    tradeType: "plombier",
    tradeLabel: "Plomberie",
    email: "y@x.test",
    phone: "01",
    whatsappNumber: "01",
    address: "Lyon",
    latitude: null,
    longitude: null,
    logoUrl: null,
    primaryColor: "#000",
    templateId: "standard",
    metaTitle: null,
    metaDescription: null,
    isPublished: true,
    plan,
    config: null,
    agent: null,
  };
}

describe("plan helpers", () => {
  it("isBusinessPlan is true only for business", () => {
    expect(isBusinessPlan("business")).toBe(true);
    expect(isBusinessPlan("pro")).toBe(false);
    expect(isBusinessPlan("free")).toBe(false);
  });
  it("isPremiumPlan stays pro OR business", () => {
    expect(isPremiumPlan("pro")).toBe(true);
    expect(isPremiumPlan("business")).toBe(true);
    expect(isPremiumPlan("free")).toBe(false);
  });
});

describe("resolveSiteConfig — map section", () => {
  const geo = (): PublicSite => ({ ...site("pro"), latitude: 45.75, longitude: 4.85 });

  it("is off by default even when coordinates exist", () => {
    const c = resolveSiteConfig(geo(), "Lyon", "pro", null);
    expect(c.sections.some((s) => s.key === "map")).toBe(false);
  });

  it("renders when enabled and the profile is geocoded", () => {
    const stored = { order: ["map"], disabled: [] };
    const c = resolveSiteConfig(geo(), "Lyon", "pro", stored);
    const map = c.sections.find((s) => s.key === "map");
    expect(map).toBeTruthy();
    expect((map!.content as { lat: number; lng: number }).lat).toBe(45.75);
  });

  it("stays hidden when enabled but the address was never geocoded", () => {
    const stored = { order: ["map"], disabled: [] };
    const c = resolveSiteConfig(site("pro"), "Lyon", "pro", stored);
    expect(c.sections.some((s) => s.key === "map")).toBe(false);
  });

  it("is available on the free plan (not premium-gated)", () => {
    const stored = { order: ["map"], disabled: [] };
    const c = resolveSiteConfig(
      { ...site("free"), latitude: 48.85, longitude: 2.35 },
      "Paris",
      "free",
      stored
    );
    expect(c.sections.some((s) => s.key === "map")).toBe(true);
  });
});

describe("resolveSiteConfig chrome — social links", () => {
  it("has no social links by default", () => {
    const c = resolveSiteConfig(site("free"), "Lyon", "free", null);
    expect(c.chrome.social).toEqual([]);
  });

  it("keeps set links in platform order and normalizes bare URLs", () => {
    const stored = {
      chrome: {
        social: {
          instagram: "instagram.com/plomberie",
          facebook: "https://facebook.com/plomberie",
        },
      },
    };
    const c = resolveSiteConfig(site("pro"), "Lyon", "pro", stored);
    expect(c.chrome.social).toEqual([
      { platform: "facebook", url: "https://facebook.com/plomberie" },
      { platform: "instagram", url: "https://instagram.com/plomberie" },
    ]);
  });

  it("drops empty, malformed and non-http links", () => {
    const stored = {
      chrome: {
        social: {
          facebook: "",
          instagram: "   ",
          linkedin: "javascript:alert(1)",
          youtube: "not a url",
          tiktok: "https://tiktok.com/@x",
        },
      },
    };
    const c = resolveSiteConfig(site("business"), "Lyon", "business", stored);
    expect(c.chrome.social).toEqual([
      { platform: "tiktok", url: "https://tiktok.com/@x" },
    ]);
  });
});

describe("resolveSiteConfig chrome — floating buttons", () => {
  it("defaults both floating buttons on", () => {
    const c = resolveSiteConfig(site("free"), "Lyon", "free", null);
    expect(c.chrome.showCallButton).toBe(true);
    expect(c.chrome.showWhatsappButton).toBe(true);
  });

  it("honours explicit off switches", () => {
    const stored = { chrome: { showCallButton: false, showWhatsappButton: false } };
    const c = resolveSiteConfig(site("business"), "Lyon", "business", stored);
    expect(c.chrome.showCallButton).toBe(false);
    expect(c.chrome.showWhatsappButton).toBe(false);
  });
});

describe("métiers d'atelier ou de boutique", () => {
  const text = (tradeType: string) =>
    JSON.stringify(
      resolveSiteConfig({ ...site("pro"), tradeType, tradeLabel: "Coiffure / barbier" }, "Lyon", "pro", null)
    );

  it("ne parle ni de devis, ni d'intervention, ni de travaux", () => {
    expect(text("coiffure")).not.toMatch(/devis|chantier|travaux|intervention (soignée|planifiée)/i);
  });

  it("garde le devis pour les métiers qui se déplacent", () => {
    expect(text("plombier")).toMatch(/Devis gratuit/);
  });
});
