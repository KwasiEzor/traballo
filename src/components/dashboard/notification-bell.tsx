"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { NotificationList } from "@/components/dashboard/notification-list";
import { MarkAllReadButton } from "@/components/dashboard/mark-all-read-button";
import { badgeLabel } from "@/lib/notifications/present";
import type { FeedItem } from "@/lib/notifications/feed";

/** Poll interval: no websocket at this scale (see NOTIFICATIONS_PLAN.md). */
const REFRESH_MS = 60_000;

export function NotificationBell({
  unread,
  items,
  align = "end",
  poll = true,
}: {
  unread: number;
  items: FeedItem[];
  align?: "start" | "end";
  /** Both shells mount a bell; only one of them refreshes the page. */
  poll?: boolean;
}) {
  const router = useRouter();
  const badge = badgeLabel(unread);

  React.useEffect(() => {
    if (!poll) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") router.refresh();
    }, REFRESH_MS);
    return () => window.clearInterval(id);
  }, [router, poll]);

  const label =
    unread > 0
      ? `Notifications, ${unread} non lue${unread > 1 ? "s" : ""}`
      : "Notifications";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" aria-label={label}>
          <Bell className="size-[22px]" />
          {badge && (
            <span
              aria-hidden
              className="absolute top-0 right-0 grid h-5 min-w-5 place-items-center rounded-full bg-helmet px-1 text-xs font-bold leading-none text-helmet-foreground"
            >
              {badge}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align} className="w-[min(22rem,calc(100vw-2rem))] p-0">
        <div className="flex items-center justify-between gap-2 px-4 py-3">
          <span className="font-display text-lg font-bold text-foreground">
            Notifications
          </span>
          {unread > 0 && (
            <MarkAllReadButton variant="ghost" className="h-11 px-3 text-sm" />
          )}
        </div>
        <DropdownMenuSeparator className="m-0" />
        <div className="max-h-[min(24rem,60vh)] overflow-y-auto">
          <NotificationList items={items} compact />
        </div>
        <DropdownMenuSeparator className="m-0" />
        <DropdownMenuItem asChild className="justify-center rounded-none py-3 text-base font-medium">
          <Link href="/dashboard/notifications">Voir toutes les notifications</Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
