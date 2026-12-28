"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Logo } from "@/components/brand/logo";
import { BetaBadge } from "@/components/shared/beta-badge";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
} from "@/components/ui/sheet";
import { MARKETING_NAV, APP_URL } from "@/lib/marketing/nav";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => setOpen(false), [pathname]);

  // On the home page the header floats over the hero's blue panel.
  const overHero = pathname === "/" && !scrolled;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-colors duration-200",
        overHero ? "bg-background xl:bg-transparent" : "bg-background",
        scrolled && "shadow-md"
      )}
    >
      <div className="container-page flex h-18 items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Link href="/" aria-label="Accueil Traballo" className="rounded-md">
            <Logo />
          </Link>
          <BetaBadge />
        </div>

        <nav className="hidden flex-1 items-center gap-1 pl-4 xl:flex">
          {MARKETING_NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-3 py-3 text-base font-medium transition-colors",
                  active
                    ? "font-semibold text-primary"
                    : "text-foreground hover:text-primary"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <ThemeToggle className={cn(overHero && "text-white hover:bg-white/15 dark:text-white")} />
          <Button
            asChild
            variant="ghost"
            className={cn(overHero && "bg-white/12 text-white hover:bg-white/20")}
          >
            <a href={`${APP_URL}/auth/signin`}>Se connecter</a>
          </Button>
          <Button asChild variant={overHero ? "helmet" : "primary"}>
            <a href={`${APP_URL}/auth/signup`}>Créer mon compte</a>
          </Button>
        </div>

        <div className="flex items-center gap-1 xl:hidden">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Ouvrir le menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-xs p-0">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="flex h-16 items-center gap-2 px-6">
                <Logo />
                <BetaBadge />
              </div>
              <nav className="flex flex-col gap-1 p-4">
                {MARKETING_NAV.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      className="rounded-lg px-3 py-3 font-display text-2xl font-bold text-foreground hover:bg-muted"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-2 p-4">
                <Button asChild variant="outline" size="lg">
                  <a href={`${APP_URL}/auth/signin`}>Se connecter</a>
                </Button>
                <Button asChild size="lg">
                  <a href={`${APP_URL}/auth/signup`}>Créer mon compte gratuit</a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
