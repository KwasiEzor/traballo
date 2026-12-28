"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/logo";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { SidebarContent } from "@/components/dashboard/sidebar-content";
import { NotificationBell } from "@/components/dashboard/notification-bell";
import type { DashboardChrome } from "@/lib/dashboard/chrome";
import type { FeedItem } from "@/lib/notifications/feed";

/** Phone and tablet header. On desktop the sidebar carries all of this. */
export function Topbar({
  user,
  chrome,
  notifications,
}: {
  user: { name: string; plan: string };
  chrome: DashboardChrome;
  notifications: { unread: number; items: FeedItem[] };
}) {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-1 bg-background px-4 sm:px-6 lg:hidden">
      <Link href="/dashboard" className="rounded-md">
        <Logo />
      </Link>
      <div className="ml-auto flex items-center gap-1">
        <NotificationBell
          unread={notifications.unread}
          items={notifications.items}
          poll={false}
        />
        <Button
          variant="ghost"
          size="icon"
          aria-label="Ouvrir le menu"
          onClick={() => setOpen(true)}
        >
          <Menu className="size-6" />
        </Button>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="flex w-[min(20rem,88vw)] flex-col bg-sidebar p-0">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <div className="flex h-18 shrink-0 items-center px-6">
            <Link href="/dashboard" onClick={() => setOpen(false)}>
              <Logo />
            </Link>
          </div>
          <div className="min-h-0 flex-1">
            <SidebarContent
              name={user.name}
              plan={user.plan}
              chrome={chrome}
              unread={notifications.unread}
              onNavigate={() => setOpen(false)}
            />
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
