"use client";

import * as React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { PLANS } from "@/lib/marketing/plans";
import { APP_URL } from "@/lib/marketing/nav";
import { DrawnCheck } from "@/components/motion/drawn-check";
import { OdometerNumber } from "@/components/motion/odometer-number";

export function PricingTiers({ onWhite = false }: { onWhite?: boolean }) {
  const [yearly, setYearly] = React.useState(false);

  return (
    <div>
      <div
        role="group"
        aria-label="Période de facturation"
        className={cn(
          "mb-7 inline-flex rounded-xl p-1",
          onWhite ? "bg-background" : "bg-card"
        )}
      >
        {[
          { yearly: false, label: "Au mois" },
          { yearly: true, label: "À l'année" },
        ].map((o) => {
          const active = o.yearly === yearly;
          return (
            <button
              key={o.label}
              type="button"
              aria-pressed={active}
              onClick={() => setYearly(o.yearly)}
              className="relative h-12 rounded-lg px-5 font-semibold"
            >
              {active && (
                <motion.span
                  layoutId="pricing-period"
                  className="absolute inset-0 rounded-lg bg-foreground"
                  transition={{ type: "spring", stiffness: 500, damping: 38 }}
                />
              )}
              <span className={cn("relative", active ? "text-background" : "text-foreground")}>
                {o.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {PLANS.map((plan) => {
          const price = yearly ? plan.priceYearly : plan.priceMonthly;
          const note =
            plan.priceMonthly === 0
              ? "Gratuit, sans limite de durée"
              : yearly
                ? `soit ${plan.priceYearly * 12} € payés à l'année`
                : `ou ${plan.priceYearly} € par mois payé à l'année`;

          return (
            <article
              key={plan.id}
              className={cn(
                "flex flex-col rounded-3xl p-7 sm:p-8",
                plan.featured
                  ? "bg-deep text-deep-foreground"
                  : onWhite
                    ? "bg-background text-foreground"
                    : "bg-card text-foreground"
              )}
            >
              <h3 className="text-[1.625rem] font-extrabold">{plan.name}</h3>
              <p className="mt-3 flex items-baseline gap-2">
                <span className="inline-flex items-baseline font-display text-6xl font-extrabold leading-none tracking-tight">
                  <OdometerNumber value={price} />
                  <span>&nbsp;€</span>
                </span>
                <span className={plan.featured ? "text-deep-muted" : "text-muted-foreground"}>
                  par mois
                </span>
              </p>
              <p
                className={cn(
                  "mt-3 text-[15px]",
                  plan.featured ? "text-deep-muted" : "text-muted-foreground"
                )}
              >
                {note}
              </p>
              <p className="mt-4 text-[17px] leading-normal">{plan.tagline}</p>
              <ul className="mt-5 mb-8 space-y-3">
                {plan.highlights.map((h, i) => (
                  <li key={h} className="flex gap-3">
                    <DrawnCheck
                      delay={i * 0.05}
                      className={cn(
                        "mt-0.5 size-5",
                        plan.featured ? "text-helmet" : "text-primary"
                      )}
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <Button
                asChild
                size="lg"
                variant={plan.featured ? "helmet" : onWhite ? "outline" : "secondary"}
                className={cn("mt-auto w-full", onWhite && !plan.featured && "border-transparent")}
              >
                <a href={`${APP_URL}/auth/signup?plan=${plan.id}`}>{plan.cta}</a>
              </Button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
