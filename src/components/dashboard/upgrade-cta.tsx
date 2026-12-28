import Link from "next/link";
import { Button, type ButtonProps } from "@/components/ui/button";

type Plan = "free" | "pro" | "business" | string;

/** The plan a Free/Pro account should be nudged toward. */
function nextPlan(plan: Plan): "pro" | "business" | null {
  if (plan === "free") return "pro";
  if (plan === "pro") return "business";
  return null;
}

const LABEL = { pro: "Pro", business: "Business" } as const;
const HREF = "/dashboard/settings?tab=abonnement";

/** Compact inline button, safe to drop anywhere; renders nothing on Business. */
export function UpgradeButton({
  plan,
  size,
  variant,
  className,
}: { plan: Plan } & Pick<ButtonProps, "size" | "variant" | "className">) {
  const target = nextPlan(plan);
  if (!target) return null;
  return (
    <Button asChild size={size} variant={variant} className={className}>
      <Link href={HREF}>Passer à {LABEL[target]}</Link>
    </Button>
  );
}

/** Page-level card: headline, reason, button. Renders nothing on Business. */
export function UpgradeCard({
  plan,
  reason,
  className,
}: {
  plan: Plan;
  /** Why this user would want to upgrade, shown as the body copy. */
  reason?: string;
  className?: string;
}) {
  const target = nextPlan(plan);
  if (!target) return null;

  const defaultReason =
    target === "pro"
      ? "Factures illimitées, relances et rappels automatiques, galerie et avis sur votre site."
      : "Un assistant répond aux visiteurs de votre site et vous transmet leurs demandes.";

  return (
    <div className={className}>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 rounded-2xl bg-primary-subtle px-6 py-5">
        <div className="min-w-0 max-w-[44rem]">
          <p className="font-display text-xl font-bold">Passez au plan {LABEL[target]}</p>
          <p className="mt-1 text-foreground/80">{reason ?? defaultReason}</p>
        </div>
        <Button asChild>
          <Link href={HREF}>Voir le plan {LABEL[target]}</Link>
        </Button>
      </div>
    </div>
  );
}
