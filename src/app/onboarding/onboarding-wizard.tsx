"use client";

import * as React from "react";
import { useActionState } from "react";
import {
  Amphora,
  ArrowLeft,
  ArrowRight,
  BrickWall,
  Check,
  Croissant,
  Droplets,
  Flower2,
  Footprints,
  Gem,
  Grid2x2,
  Guitar,
  Hammer,
  House,
  KeyRound,
  Leaf,
  Loader2,
  PaintRoller,
  Scissors,
  Shirt,
  SprayCan,
  Truck,
  WashingMachine,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertContent, AlertDescription } from "@/components/ui/alert";
import { Mascot } from "@/components/shared/mascot";
import {
  TRADES,
  BRAND_COLORS,
  tradeLabel,
  type TradeValue,
} from "@/lib/artisan/trades";
import { completeOnboarding, type OnboardingState } from "./actions";

const STEPS = [
  {
    title: "Quel est votre métier ?",
    hint: "Je prépare votre site avec les prestations de votre métier.",
  },
  {
    title: "Comment vous joindre ?",
    hint: "Votre numéro sera bien visible : un geste, et le client vous appelle.",
  },
  {
    title: "Votre couleur",
    hint: "Celle de votre camionnette, par exemple. Votre site et vos factures la suivront.",
  },
  {
    title: "Tout est bon ?",
    hint: "Relisez, puis on ouvre l'atelier. Tout reste modifiable.",
  },
];

/** Shown first; the others sit behind « Voir les métiers ». */
const COMMON_TRADES = 6;

const TRADE_ICONS: Record<TradeValue, LucideIcon> = {
  plombier: Droplets,
  electricien: Zap,
  menuisier: Hammer,
  macon: BrickWall,
  peintre: PaintRoller,
  carreleur: Grid2x2,
  couvreur: House,
  serrurier: KeyRound,
  jardinier: Leaf,
  nettoyage: SprayCan,
  demenagement: Truck,
  reparation: WashingMachine,
  coiffure: Scissors,
  couture: Shirt,
  bijouterie: Gem,
  cordonnerie: Footprints,
  fleuriste: Flower2,
  patisserie: Croissant,
  ceramique: Amphora,
  lutherie: Guitar,
  autre: Wrench,
};
const initial: OnboardingState = {};

export function OnboardingWizard({ businessName }: { businessName: string }) {
  const [state, action, pending] = useActionState(completeOnboarding, initial);
  const [step, setStep] = React.useState(0);
  const last = step === STEPS.length - 1;
  const [allTrades, setAllTrades] = React.useState(false);
  const [form, setForm] = React.useState({
    ownerName: "",
    tradeType: "plombier",
    serviceArea: "",
    phone: "",
    whatsappNumber: "",
    address: "",
    primaryColor: BRAND_COLORS[0].value,
  });

  const set = (k: keyof typeof form, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const canNext =
    (step === 0 &&
      form.ownerName.trim().length > 1 &&
      form.serviceArea.trim().length > 1) ||
    (step === 1 && form.phone.trim().length > 5) ||
    step === 2;

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div
        role="img"
        aria-label={`Étape ${step + 1} sur ${STEPS.length}`}
        className="flex gap-1.5"
      >
        {STEPS.map((s, i) => (
          <span
            key={s.title}
            className={cn(
              "h-2 flex-1 rounded-full transition-colors",
              i <= step ? "bg-primary" : "bg-foreground/15",
            )}
          />
        ))}
      </div>

      <h1 className="mt-7 text-[2rem] font-extrabold leading-[1.1] sm:text-[2.75rem]">
        {STEPS[step].title}
      </h1>
      <div className="mt-5 flex items-center gap-3">
        <Mascot
          key={last ? "success" : "welcome"}
          pose={last ? "success" : "welcome"}
          size={84}
        />
        <p className="rounded-2xl rounded-bl-md bg-card px-4 py-3.5 leading-snug">
          {STEPS[step].hint}
        </p>
      </div>

      <form
        action={action}
        onSubmit={(e) => {
          // Only the final step may submit.
          if (!last) e.preventDefault();
        }}
        className="mt-7"
      >
        {/* Hidden mirrors so the single server action gets everything */}
        {Object.entries(form).map(([k, v]) => (
          <input key={k} type="hidden" name={k} value={v} />
        ))}

        {state.error && (
          <Alert variant="destructive" className="mb-6">
            <AlertContent>
              <AlertDescription>{state.error}</AlertDescription>
            </AlertContent>
          </Alert>
        )}

        {step === 0 && (
          <div className="space-y-6">
            <Field
              label="Votre nom et prénom"
              error={state.fieldErrors?.ownerName}
            >
              <Input
                value={form.ownerName}
                onChange={(e) => set("ownerName", e.target.value)}
                placeholder="Jean Dupont"
                autoFocus
              />
            </Field>
            <fieldset>
              <legend className="mb-2 font-semibold">Votre métier</legend>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {TRADES.slice(0, allTrades ? undefined : COMMON_TRADES).map(
                  (t) => {
                    const Icon = TRADE_ICONS[t.value];
                    const active = form.tradeType === t.value;
                    return (
                      <button
                        key={t.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => set("tradeType", t.value)}
                        className={cn(
                          "flex min-h-28 flex-col justify-between gap-3 rounded-2xl p-4 text-left font-semibold leading-tight transition-colors",
                          active
                            ? "bg-primary text-primary-foreground"
                            : "bg-card hover:bg-primary-subtle",
                        )}
                      >
                        <Icon
                          className={cn(
                            "size-7",
                            active ? "text-current" : "text-primary",
                          )}
                        />
                        {t.label}
                      </button>
                    );
                  },
                )}
              </div>
              {!allTrades && (
                <button
                  type="button"
                  onClick={() => setAllTrades(true)}
                  className="mt-2 min-h-11 rounded-md font-semibold text-primary underline-offset-4 hover:underline"
                >
                  Voir les {TRADES.length} métiers
                </button>
              )}
            </fieldset>
            <Field
              label="Votre ville ou zone"
              hint="Votre ville, ou un rayon si vous vous déplacez."
              error={state.fieldErrors?.serviceArea}
            >
              <Input
                value={form.serviceArea}
                onChange={(e) => set("serviceArea", e.target.value)}
                placeholder="Lyon et périphérie (20 km)"
              />
            </Field>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6">
            <Field label="Téléphone" error={state.fieldErrors?.phone}>
              <Input
                type="tel"
                value={form.phone}
                onChange={(e) => set("phone", e.target.value)}
                placeholder="06 12 34 56 78"
                autoFocus
              />
            </Field>
            <Field
              label="Numéro WhatsApp"
              hint="Facultatif, pour le bouton de contact du site."
            >
              <Input
                type="tel"
                value={form.whatsappNumber}
                onChange={(e) => set("whatsappNumber", e.target.value)}
                placeholder="+33 6 12 34 56 78"
              />
            </Field>
            <Field
              label="Adresse de l'atelier"
              hint="Facultatif. Adresse complète (n°, rue, code postal, ville) : elle place votre atelier sur la carte du site."
            >
              <Input
                value={form.address}
                onChange={(e) => set("address", e.target.value)}
                placeholder="12 rue des Artisans, 69003 Lyon"
              />
            </Field>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <fieldset>
              <legend className="sr-only">Couleur principale</legend>
              <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
                {BRAND_COLORS.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    onClick={() => set("primaryColor", c.value)}
                    className={cn(
                      "relative aspect-square rounded-full border-4 border-card outline-3 transition-transform hover:scale-105",
                      form.primaryColor === c.value
                        ? "outline-foreground"
                        : "outline-transparent",
                    )}
                    style={{ backgroundColor: c.value }}
                    aria-label={c.name}
                    aria-pressed={form.primaryColor === c.value}
                  >
                    {form.primaryColor === c.value && (
                      <Check className="absolute inset-0 m-auto size-6 text-white" />
                    )}
                  </button>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-2">
                <input
                  type="color"
                  value={form.primaryColor}
                  onChange={(e) => set("primaryColor", e.target.value)}
                  className="size-12 cursor-pointer rounded-md border border-input bg-card"
                  aria-label="Couleur personnalisée"
                />
                <span className="tabular-nums text-muted-foreground">
                  {form.primaryColor}
                </span>
              </div>
            </fieldset>
            <p className="rounded-2xl bg-card p-5 text-muted-foreground">
              Le logo se règle plus tard, dans <strong>Mon site</strong>. Vous
              pourrez tout modifier à tout moment.
            </p>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-3 rounded-2xl bg-card p-6">
            <Row k="Entreprise" v={businessName} />
            <Row k="Responsable" v={form.ownerName || "—"} />
            <Row k="Métier" v={tradeLabel(form.tradeType)} />
            <Row k="Zone" v={form.serviceArea || "—"} />
            <Row k="Téléphone" v={form.phone || "—"} />
            {form.whatsappNumber && (
              <Row k="WhatsApp" v={form.whatsappNumber} />
            )}
            <Row
              k="Couleur"
              v={
                <span className="flex items-center gap-2">
                  <span
                    className="size-4 rounded-full border border-border"
                    style={{ backgroundColor: form.primaryColor }}
                  />
                  {form.primaryColor}
                </span>
              }
            />
          </div>
        )}

        <div className="mt-8 flex items-center justify-between">
          {step > 0 ? (
            <Button
              type="button"
              variant="ghost"
              size="lg"
              onClick={() => setStep((s) => s - 1)}
            >
              <ArrowLeft className="size-4" />
              Retour
            </Button>
          ) : (
            <span />
          )}

          {!last ? (
            // Distinct `key` from the submit button below: React must mount a
            // fresh node rather than flip this one's `type` to "submit"
            // mid-click, which would submit the form on "Continuer".
            <Button
              key="next"
              type="button"
              size="lg"
              disabled={!canNext}
              onClick={() => setStep((s) => s + 1)}
            >
              Continuer
              <ArrowRight className="size-4" />
            </Button>
          ) : (
            <Button key="submit" type="submit" size="lg" disabled={pending}>
              {pending && <Loader2 className="size-4 animate-spin" />}
              Ouvrir mon atelier
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label className="block">
        <span className="mb-2 block">{label}</span>
        {children}
      </Label>
      {hint && !error && (
        <p className="text-[15px] text-muted-foreground">{hint}</p>
      )}
      {error && <p className="text-[15px] text-destructive">{error}</p>}
    </div>
  );
}

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border pb-2.5 last:border-0 last:pb-0">
      <span className="text-muted-foreground">{k}</span>
      <span className="text-right font-medium text-foreground">{v}</span>
    </div>
  );
}
