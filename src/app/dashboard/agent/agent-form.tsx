"use client";

import * as React from "react";
import { useActionState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Alert, AlertContent, AlertDescription } from "@/components/ui/alert";
import { saveAgentConfig, type AgentState } from "./actions";
import type { AiAgentConfig } from "@/db/schema";

const initial: AgentState = {};

const DEFAULT_OPENING = "Bonjour ! Comment puis-je vous aider ?";
const BOT = "max-w-[88%] self-start rounded-[1.25rem] rounded-bl-md bg-white px-4 py-3 text-[#23140b]";
const VISITOR =
  "max-w-[88%] self-end rounded-[1.25rem] rounded-br-md bg-helmet px-4 py-3 text-helmet-foreground";

/** What each tone sounds like. Illustration only, nothing is sent. */
const SAMPLE: Record<string, string> = {
  professional:
    "Je transmets votre demande tout de suite. Pouvez-vous me laisser votre nom et votre numéro ?",
  warm: "Aïe, une fuite, on ne va pas laisser traîner ça ! Je préviens l'équipe : votre nom et votre numéro ?",
  direct: "Je transmets. Votre nom et votre numéro ?",
};

export function AgentForm({
  config,
  businessName,
  locked = false,
}: {
  config?: AiAgentConfig;
  businessName: string;
  /** Plan below Business — the agent can be prepared but won't show on the site. */
  locked?: boolean;
}) {
  const [state, action, pending] = useActionState(saveAgentConfig, initial);
  const [enabled, setEnabled] = React.useState(config?.isEnabled ?? true);
  const [tone, setTone] = React.useState(config?.tone ?? "professional");

  const [agentName, setAgentName] = React.useState(
    config?.agentName ?? `Assistant de ${businessName}`
  );
  const [opening, setOpening] = React.useState(config?.openingMessage ?? "");

  React.useEffect(() => {
    if (state.ok) toast.success("Assistant enregistré.");
    if (state.error) toast.error(state.error);
  }, [state]);

  return (
    <form action={action} className="grid items-stretch gap-6 xl:grid-cols-[3fr_2fr]">
      <input type="hidden" name="isEnabled" value={enabled ? "on" : "off"} />
      <input type="hidden" name="tone" value={tone} />

      <div className="min-w-0 space-y-5">
        {state.error && (
          <Alert variant="destructive">
            <AlertContent>
              <AlertDescription>{state.error}</AlertDescription>
            </AlertContent>
          </Alert>
        )}

        <section className="flex items-center justify-between gap-5 rounded-2xl bg-card p-6">
          <div>
            <h2 id="agent-enabled" className="text-xl font-bold">
              {enabled ? "L'assistant répond sur votre site" : "L'assistant est au repos"}
            </h2>
            <p className="mt-1 text-muted-foreground">
              {locked
                ? "Réglage enregistré. Il apparaîtra sur votre site au passage à Business."
                : enabled
                  ? "Vous recevez un e-mail dès qu'un visiteur laisse ses coordonnées."
                  : "La discussion n'apparaît pas sur votre site."}
            </p>
          </div>
          <Switch
            aria-labelledby="agent-enabled"
            checked={enabled}
            onCheckedChange={setEnabled}
          />
        </section>

        <section className="grid gap-5 rounded-2xl bg-card p-6 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="agentName">Son nom</Label>
            <Input
              id="agentName"
              name="agentName"
              required
              value={agentName}
              onChange={(e) => setAgentName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="tone">Son ton</Label>
            <Select value={tone} onValueChange={setTone}>
              <SelectTrigger id="tone">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="professional">Professionnel (vouvoiement)</SelectItem>
                <SelectItem value="warm">Chaleureux</SelectItem>
                <SelectItem value="direct">Direct et concis</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="openingMessage">Message d&apos;accueil</Label>
            <Textarea
              id="openingMessage"
              name="openingMessage"
              rows={2}
              value={opening}
              onChange={(e) => setOpening(e.target.value)}
              placeholder={DEFAULT_OPENING}
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="businessContext">Ce qu&apos;il doit savoir</Label>
            <p id="businessContext-hint" className="text-[15px] text-muted-foreground">
              Services, tarifs indicatifs, zone, horaires, questions fréquentes.
              Plus c&apos;est précis, mieux il répond.
            </p>
            <Textarea
              id="businessContext"
              name="businessContext"
              aria-describedby="businessContext-hint"
              rows={8}
              defaultValue={config?.businessContext ?? ""}
              placeholder={
                "Je me déplace dans un rayon de 20 km autour de Charleroi.\nDépannage plomberie à partir de 90 € TTC.\nDisponible du lundi au samedi, 8 h à 19 h.\nPas de chantier le dimanche."
              }
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="offHoursMessage">Message hors horaires</Label>
            <Textarea
              id="offHoursMessage"
              name="offHoursMessage"
              rows={2}
              defaultValue={config?.offHoursMessage ?? ""}
              placeholder="Nous sommes fermés, laissez vos coordonnées et nous vous rappelons."
            />
          </div>
        </section>

        <Button type="submit" size="lg" disabled={pending}>
          {pending && <Loader2 className="size-4 animate-spin" />}
          Enregistrer
        </Button>
      </div>

      <aside
        aria-label="Exemple de conversation"
        className="flex min-w-0 flex-col gap-3 self-start rounded-3xl bg-deep p-6 text-deep-foreground xl:sticky xl:top-8"
      >
        <h2 className="text-[1.375rem] font-bold">Sur votre site</h2>
        <p className="mb-2 text-deep-muted">{agentName || "Votre assistant"}, exemple d&apos;échange</p>
        <p className={BOT}>{opening || DEFAULT_OPENING}</p>
        <p className={VISITOR}>Vous passez demain pour une fuite ?</p>
        <p className={BOT}>{SAMPLE[tone] ?? SAMPLE.professional}</p>
        <p className={VISITOR}>Paolo Rossi, 0470 55 50 12</p>
      </aside>
    </form>
  );
}
