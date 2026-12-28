"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Plus, Trash2, Loader2 } from "lucide-react";
import { formatEUR } from "@/lib/utils";
import { addDays, parisDate } from "@/lib/time";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Alert, AlertContent, AlertDescription } from "@/components/ui/alert";
import { InvoicePaper } from "@/components/dashboard/invoice-paper";
import { createInvoice } from "./actions/create-invoice";
import type { Client } from "@/db/schema";
import type { InvoiceItemInput } from "@/lib/validations/invoice";

const PAYMENT_DAYS = 30;

export function InvoiceForm({
  clients,
  defaultClientId,
  artisan,
}: {
  clients: Pick<Client, "id" | "name" | "address">[];
  defaultClientId?: string;
  artisan: { businessName: string; address: string | null };
}) {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const [clientId, setClientId] = React.useState(defaultClientId ?? "");
  const [issueDate, setIssueDate] = React.useState(() => parisDate());
  const [dueDate, setDueDate] = React.useState(() => addDays(parisDate(), PAYMENT_DAYS));
  const [items, setItems] = React.useState<InvoiceItemInput[]>([
    { description: "", quantity: 1, unitPrice: 0, taxRate: 21 },
  ]);

  const setItem = (i: number, field: keyof InvoiceItemInput, value: string | number) =>
    setItems((prev) =>
      prev.map((it, idx) => (idx === i ? { ...it, [field]: value } : it))
    );

  const totals = items.reduce(
    (acc, it) => {
      const sub = Number(it.quantity) * Number(it.unitPrice);
      acc.subtotal += sub;
      acc.tax += (sub * Number(it.taxRate)) / 100;
      return acc;
    },
    { subtotal: 0, tax: 0 }
  );
  const client = clients.find((c) => c.id === clientId) ?? null;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!clientId) return setError("Sélectionnez un client.");
    setLoading(true);
    const result = await createInvoice({ clientId, issueDate, dueDate, items });
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
    // success → server action redirects
  }

  return (
    <div className="grid items-start gap-7 xl:grid-cols-[3fr_2fr]">
      <form onSubmit={submit} className="min-w-0 space-y-5">
        {error && (
          <Alert variant="destructive">
            <AlertContent>
              <AlertDescription>{error}</AlertDescription>
            </AlertContent>
          </Alert>
        )}

        <section className="grid gap-5 rounded-2xl bg-card p-6 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="client">Client</Label>
            {clients.length === 0 ? (
              <p className="text-muted-foreground">
                Votre carnet est vide.{" "}
                <Link
                  href="/dashboard/clients/new"
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  Ajoutez un client
                </Link>{" "}
                pour commencer.
              </p>
            ) : (
              <Select value={clientId} onValueChange={setClientId}>
                <SelectTrigger id="client">
                  <SelectValue placeholder="Choisir un client" />
                </SelectTrigger>
                <SelectContent>
                  {clients.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="issueDate">Émise le</Label>
            <Input
              id="issueDate"
              type="date"
              value={issueDate}
              onChange={(e) => setIssueDate(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="dueDate">Échéance</Label>
            <Input
              id="dueDate"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              required
            />
          </div>
        </section>

        <section className="rounded-2xl bg-card p-6">
          <h2 className="text-[1.375rem] font-bold">Prestations</h2>
          <ul className="mt-2 divide-y divide-border">
            {items.map((item, i) => (
              <li key={i} className="grid grid-cols-[1fr_1fr_1fr_auto] items-end gap-3 py-5">
                <div className="col-span-3 space-y-2 sm:col-span-4">
                  <Label htmlFor={`description-${i}`}>Description</Label>
                  <Input
                    id={`description-${i}`}
                    value={item.description}
                    onChange={(e) => setItem(i, "description", e.target.value)}
                    placeholder="Prestation ou fourniture"
                    required
                  />
                </div>
                <div className="order-1 space-y-2 sm:order-none">
                  <Label htmlFor={`quantity-${i}`}>Quantité</Label>
                  <Input
                    id={`quantity-${i}`}
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step="0.01"
                    value={item.quantity}
                    onChange={(e) => setItem(i, "quantity", Number(e.target.value))}
                  />
                </div>
                <div className="order-1 space-y-2 sm:order-none">
                  <Label htmlFor={`unitPrice-${i}`}>Prix HT</Label>
                  <Input
                    id={`unitPrice-${i}`}
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step="0.01"
                    value={item.unitPrice}
                    onChange={(e) => setItem(i, "unitPrice", Number(e.target.value))}
                  />
                </div>
                <div className="order-1 space-y-2 sm:order-none">
                  <Label htmlFor={`taxRate-${i}`}>TVA %</Label>
                  <Input
                    id={`taxRate-${i}`}
                    type="number"
                    inputMode="decimal"
                    min={0}
                    max={100}
                    step="0.1"
                    value={item.taxRate}
                    onChange={(e) => setItem(i, "taxRate", Number(e.target.value))}
                  />
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="mb-1"
                  aria-label={`Supprimer la ligne ${i + 1}`}
                  disabled={items.length === 1}
                  onClick={() => setItems((p) => p.filter((_, idx) => idx !== i))}
                >
                  <Trash2 className="size-5" />
                </Button>
              </li>
            ))}
          </ul>
          <Button
            type="button"
            variant="secondary"
            onClick={() =>
              setItems((p) => [
                ...p,
                // A second line usually shares the VAT rate of the first.
                {
                  description: "",
                  quantity: 1,
                  unitPrice: 0,
                  taxRate: p[p.length - 1]?.taxRate ?? 21,
                },
              ])
            }
          >
            <Plus className="size-5" /> Ajouter une ligne
          </Button>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-card p-6">
          <p className="font-display text-2xl font-bold tabular-nums">
            {formatEUR(totals.subtotal + totals.tax)}{" "}
            <span className="font-sans text-base font-medium text-muted-foreground">TTC</span>
          </p>
          <div className="flex flex-wrap gap-2.5">
            <Button type="button" variant="ghost" onClick={() => router.back()}>
              Annuler
            </Button>
            <Button type="submit" disabled={loading || clients.length === 0}>
              {loading && <Loader2 className="size-4 animate-spin" />}
              Créer la facture
            </Button>
          </div>
        </div>
      </form>

      <aside className="min-w-0 xl:sticky xl:top-8">
        <h2 className="mb-3 font-sans text-base font-semibold tracking-normal">
          Ce que votre client recevra
        </h2>
        <InvoicePaper
          artisan={artisan}
          client={client}
          number="Brouillon"
          issueDate={issueDate}
          dueDate={dueDate}
          lines={items}
          subtotal={totals.subtotal}
          tax={totals.tax}
        />
      </aside>
    </div>
  );
}
