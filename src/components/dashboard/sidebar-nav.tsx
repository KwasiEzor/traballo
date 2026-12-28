"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { DASHBOARD_NAV } from "@/lib/dashboard/nav";
import { badgeLabel } from "@/lib/notifications/present";

export function SidebarNav({
  onNavigate,
  unread = 0,
}: {
  onNavigate?: () => void;
  unread?: number;
}) {
  const pathname = usePathname();
  const unreadBadge = badgeLabel(unread);

  return (
    <nav aria-label="Navigation principale" className="flex flex-col gap-1">
      {DASHBOARD_NAV.map((item) => {
        const active = item.exact
          ? pathname === item.href
          : pathname === item.href || pathname.startsWith(item.href + "/");
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex min-h-12 items-center gap-3 rounded-lg px-3.5 text-[17px] transition-colors",
              active
                ? "bg-sidebar-primary font-bold text-sidebar-primary-foreground"
                : "font-medium text-sidebar-foreground hover:bg-sidebar-accent"
            )}
          >
            <item.icon className="size-[21px] shrink-0" />
            {item.label}
            {item.showUnread && unreadBadge && (
              <span className="ml-auto rounded-full bg-helmet px-2 py-1 text-sm font-bold leading-none text-helmet-foreground tabular-nums">
                {unreadBadge}
                <span className="sr-only"> non lues</span>
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
