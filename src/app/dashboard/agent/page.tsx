import type { Metadata } from "next";
import Link from "next/link";
import { eq } from "drizzle-orm";
import { requireAuth } from "@/lib/auth";
import { withTenant } from "@/lib/db/tenant";
import { aiAgentConfig } from "@/db/schema";
import { isBusinessPlan } from "@/lib/artisan/templates";
import { getArtisanProfile } from "@/lib/artisan/profile";
import { PageHeader } from "@/components/dashboard/page-header";
import { NoticeBand } from "@/components/dashboard/notice-band";
import { Button } from "@/components/ui/button";
import { AgentForm } from "./agent-form";

export const metadata: Metadata = { title: "Assistant" };
export const dynamic = "force-dynamic";

export default async function AgentPage() {
  const { tenantId, plan } = await requireAuth();
  const [config, profile] = await Promise.all([
    withTenant(tenantId, (tx) =>
      tx.query.aiAgentConfig.findFirst({
        where: eq(aiAgentConfig.tenantId, tenantId),
      })
    ),
    getArtisanProfile(),
  ]);

  const business = isBusinessPlan(plan);

  return (
    <>
      <PageHeader
        title="Assistant"
        description="Il répond aux visiteurs de votre site quand vous avez les mains prises."
      />

      {!business && (
        <NoticeBand
          className="mb-5"
          title="L'assistant fait partie du plan Business"
          actions={
            <Button asChild className="bg-[#23140b] text-white hover:bg-[#23140b]/85">
              <Link href="/dashboard/settings?tab=abonnement">Passer à Business</Link>
            </Button>
          }
        >
          Préparez-le dès maintenant : il s&apos;activera sur votre site dès le
          passage à Business.
        </NoticeBand>
      )}

      <AgentForm
        config={config ?? undefined}
        businessName={profile?.businessName ?? "votre entreprise"}
        locked={!business}
      />
    </>
  );
}
