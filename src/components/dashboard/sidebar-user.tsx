"use client";

import { LogOut } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { signOutAction } from "@/app/dashboard/actions";
import { initials } from "@/components/dashboard/initials";

export function SidebarUser({ name, plan }: { name: string; plan: string }) {
  return (
    <div className="flex items-center gap-3 px-1.5">
      <span
        aria-hidden="true"
        className="grid size-11 shrink-0 place-items-center rounded-full bg-helmet font-bold text-helmet-foreground"
      >
        {initials(name)}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-sidebar-foreground">{name}</p>
        <p className="text-sm capitalize text-muted-foreground">Plan {plan}</p>
      </div>
      <ThemeToggle className="-mx-1 hover:bg-sidebar-accent" />
      <form action={signOutAction}>
        <button
          type="submit"
          aria-label="Se déconnecter"
          title="Se déconnecter"
          className="grid size-11 place-items-center rounded-lg transition-colors hover:bg-sidebar-accent"
        >
          <LogOut className="size-5" />
        </button>
      </form>
    </div>
  );
}
