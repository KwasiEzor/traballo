import { redirect } from "next/navigation";
import Link from "next/link";
import { requireAuth } from "@/lib/auth";
import { isAdminEmail } from "@/lib/auth/admin";
import { adminHome } from "@/lib/admin/nav";
import { getCurrentUser } from "@/lib/auth/session";
import { getArtisanProfile, hasCompletedOnboarding } from "@/lib/artisan/profile";
import { Logo } from "@/components/brand/logo";
import { BetaBadge } from "@/components/shared/beta-badge";
import { BetaBanner } from "@/components/shared/beta-banner";
import { SidebarContent } from "@/components/dashboard/sidebar-content";
import { Topbar } from "@/components/dashboard/topbar";
import { TabBar } from "@/components/dashboard/tab-bar";
import { NotificationBell } from "@/components/dashboard/notification-bell";
import { ImpersonationBanner } from "@/components/dashboard/impersonation-banner";
import { getDashboardChrome } from "@/lib/dashboard/chrome";
import { getNotificationSummary } from "@/lib/notifications/feed";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const auth = await requireAuth();
  const { email, plan } = auth;

  // A super-admin who lands here (not impersonating) belongs in the console.
  if (isAdminEmail(email) && !auth.impersonating) {
    redirect(adminHome());
  }

  if (auth.status === "suspended" && !auth.impersonating) {
    return (
      <div className="grid min-h-dvh place-items-center bg-background p-6">
        <div className="max-w-md rounded-3xl bg-card p-8 text-center">
          <h1 className="font-display text-3xl font-extrabold text-foreground">
            Compte suspendu
          </h1>
          <p className="mt-2 text-muted-foreground">
            L&apos;accès à votre tableau de bord est temporairement suspendu.
            Contactez-nous pour rétablir votre compte.
          </p>
          <a
            href="mailto:aide@traballo.pro"
            className="mt-6 inline-flex h-12 items-center rounded-lg bg-primary px-5 font-semibold text-primary-foreground"
          >
            Contacter le support
          </a>
        </div>
      </div>
    );
  }

  if (!(await hasCompletedOnboarding())) redirect("/onboarding");

  const [user, profile, chrome, notifications] = await Promise.all([
    getCurrentUser(),
    getArtisanProfile(),
    getDashboardChrome(),
    // The bell must never take the dashboard down.
    getNotificationSummary(auth.tenantId, auth.userId).catch((e) => {
      console.error("getNotificationSummary failed", e);
      return { unread: 0, items: [] };
    }),
  ]);

  const displayName = profile?.businessName || user?.name || "Mon compte";

  return (
    <div className="min-h-dvh bg-background lg:grid lg:grid-cols-[16.5rem_minmax(0,1fr)]">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-dvh bg-sidebar lg:flex lg:flex-col">
        <div className="flex h-20 shrink-0 items-center gap-2 px-6 pt-2">
          <Link href="/dashboard" className="rounded-md">
            <Logo />
          </Link>
          <BetaBadge />
          <div className="-mr-2 ml-auto">
            <NotificationBell
              unread={notifications.unread}
              items={notifications.items}
              align="start"
            />
          </div>
        </div>
        <div className="min-h-0 flex-1">
          <SidebarContent
            name={displayName}
            plan={plan}
            chrome={chrome}
            unread={notifications.unread}
          />
        </div>
      </aside>

      <div className="flex min-w-0 flex-col">
        {auth.impersonating && auth.impersonatedBy && (
          <ImpersonationBanner by={auth.impersonatedBy} />
        )}
        <Topbar
          user={{ name: displayName, plan }}
          chrome={chrome}
          notifications={notifications}
        />
        <BetaBanner />
        <main className="flex-1 px-4 pt-4 pb-28 sm:px-6 lg:px-8 lg:pt-8 lg:pb-12">
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>
        <TabBar />
      </div>
    </div>
  );
}
