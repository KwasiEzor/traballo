"use client";

import * as React from "react";
import Link from "next/link";
import { Phone, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { telHref } from "@/lib/dashboard/agenda";
import { Input } from "@/components/ui/input";

export type ClientRow = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
};

/** Lower case, no accents: « Émile » is found by typing « emile ». */
const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

/** « 0470 55 » finds « 0470/55.50.12 ». */
const digits = (s: string) => s.replace(/\D/g, "");

function matches(c: ClientRow, query: string): boolean {
  const q = fold(query.trim());
  if (!q) return true;
  if ([c.name, c.email, c.address].some((v) => v && fold(v).includes(q))) return true;
  const d = digits(q);
  return d.length >= 3 && !/[a-z]/.test(q) && digits(c.phone ?? "").includes(d);
}

/** The address book, filtered as you type. */
export function ClientList({
  clients,
  currentId,
  compact = false,
}: {
  clients: ClientRow[];
  currentId?: string;
  /** Narrow column next to an open client. */
  compact?: boolean;
}) {
  const [query, setQuery] = React.useState("");
  const shown = clients.filter((c) => matches(c, query));

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Chercher un client"
          placeholder="Chercher un client"
          className="pl-12"
        />
      </div>

      {shown.length === 0 ? (
        <p role="status" className="rounded-2xl bg-card px-6 py-8 text-center text-muted-foreground">
          Personne à ce nom dans votre carnet.
        </p>
      ) : (
        <ul
          className={cn(
            "rounded-2xl bg-card p-2",
            compact ? "max-h-[70dvh] overflow-y-auto" : "divide-y divide-border/70"
          )}
        >
          {shown.map((c) => {
            const active = c.id === currentId;
            const call = telHref(c.phone);
            return (
              <li key={c.id} className="flex items-center gap-2">
                <Link
                  href={`/dashboard/clients/${c.id}`}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "min-w-0 flex-1 rounded-lg px-4 py-3.5",
                    active ? "bg-primary text-primary-foreground" : "hover:bg-muted/70"
                  )}
                >
                  <span className="block truncate text-[17px] font-semibold">{c.name}</span>
                  {(c.address || c.email) && (
                    <span
                      className={cn("block truncate text-[15px]", !active && "text-muted-foreground")}
                    >
                      {c.address?.replace(/\s*\n+\s*/g, ", ") || c.email}
                    </span>
                  )}
                </Link>
                {!compact && call && (
                  <a
                    href={call}
                    aria-label={`Appeler ${c.name}`}
                    className="mr-2 flex h-12 min-w-12 items-center justify-center gap-2 rounded-lg bg-primary-subtle px-3.5 font-semibold hover:brightness-95"
                  >
                    <Phone className="size-5" />
                    <span className="hidden tabular-nums sm:inline">{c.phone}</span>
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
