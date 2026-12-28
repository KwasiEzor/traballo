"use client";

import * as React from "react";
import Link from "next/link";
import { ReceiptText, Users, CalendarDays } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

const ACTIONS = [
  { label: "Nouvelle facture", href: "/dashboard/invoices/new", icon: ReceiptText },
  { label: "Nouveau rendez-vous", href: "/dashboard/appointments/new", icon: CalendarDays },
  { label: "Nouveau client", href: "/dashboard/clients/new", icon: Users },
];

/** Creation shortcuts, opened by the trigger passed as child. */
export function CreateMenu({
  align = "end",
  children,
}: {
  align?: "start" | "center" | "end";
  children: React.ReactNode;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>
      <DropdownMenuContent align={align} sideOffset={10} className="w-64 rounded-xl p-2">
        {ACTIONS.map((a) => (
          <DropdownMenuItem
            key={a.href}
            asChild
            className="min-h-12 rounded-lg px-3 text-base font-medium"
          >
            <Link href={a.href}>
              <a.icon className="size-5" /> {a.label}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
