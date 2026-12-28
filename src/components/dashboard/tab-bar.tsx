"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, House, Plus, ReceiptText, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { CreateMenu } from "@/components/dashboard/create-menu";

const TABS = [
  { label: "Accueil", href: "/dashboard", icon: House, exact: true },
  { label: "Agenda", href: "/dashboard/appointments", icon: CalendarDays },
  null,
  { label: "Factures", href: "/dashboard/invoices", icon: ReceiptText },
  { label: "Clients", href: "/dashboard/clients", icon: Users },
];

/** Thumb-reach navigation on phones and tablets. */
export function TabBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Raccourcis"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="mx-auto grid h-[4.5rem] max-w-lg grid-cols-5 items-center px-2">
        {TABS.map((tab) => {
          if (!tab) {
            return (
              <li key="create" className="flex justify-center">
                <CreateMenu align="center">
                  <button
                    type="button"
                    aria-label="Créer"
                    className="grid size-14 place-items-center rounded-2xl bg-helmet text-helmet-foreground outline-none transition-transform focus-visible:ring-2 focus-visible:ring-ring active:scale-95"
                  >
                    <Plus className="size-7" />
                  </button>
                </CreateMenu>
              </li>
            );
          }
          const active = tab.exact ? pathname === tab.href : pathname.startsWith(tab.href);
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-14 flex-col items-center justify-center gap-1 rounded-lg text-sm",
                  active ? "font-bold text-primary" : "font-medium text-muted-foreground"
                )}
              >
                <tab.icon className="size-6" />
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
