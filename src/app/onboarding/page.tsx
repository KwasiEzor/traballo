import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { requireAuth } from "@/lib/auth";
import { isAdminEmail } from "@/lib/auth/admin";
import { adminHome } from "@/lib/admin/nav";
import { db } from "@/lib/db";
import { users } from "@/db/schema";
import { hasCompletedOnboarding } from "@/lib/artisan/profile";
import { Logo } from "@/components/brand/logo";
import { OnboardingWizard } from "./onboarding-wizard";

export const metadata: Metadata = { title: "Bienvenue" };

export default async function OnboardingPage() {
  const { userId, email, impersonating } = await requireAuth();

  if (isAdminEmail(email) && !impersonating) {
    redirect(adminHome());
  }
  if (await hasCompletedOnboarding()) {
    redirect("/dashboard");
  }

  const me = await db.query.users.findFirst({
    where: eq(users.id, userId),
    columns: { fullName: true },
  });

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header>
        <div className="container-page flex h-18 items-center">
          <Logo />
        </div>
      </header>
      <main className="flex flex-1 justify-center px-5 pt-4 pb-16 sm:pt-8">
        <OnboardingWizard businessName={me?.fullName ?? "Votre entreprise"} />
      </main>
    </div>
  );
}
