import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/brand/logo";

// Auth pages are served on app.<rootDomain>, where middleware rewrites "/"
// to the (authenticated) dashboard — so "back to home" must point at the
// marketing site's root domain explicitly, not a relative "/".
const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN || "traballo.pro";
const homeUrl = `https://${rootDomain}`;

/**
 * Two-pane auth layout: form on the left, a workshop photo on the
 * right. On mobile the panel collapses.
 */
export function AuthShell({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="grid min-h-dvh bg-background lg:grid-cols-[1fr_0.9fr]">
      <div className="flex flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between gap-4">
          <Link href={homeUrl} className="w-fit rounded-md">
            <Logo />
          </Link>
          <Link
            href={homeUrl}
            className="inline-flex min-h-11 items-center gap-1.5 font-medium text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-5" />
            Retour à l&apos;accueil
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-[27rem]">
            <h1 className="text-4xl font-extrabold leading-tight text-foreground sm:text-[2.75rem]">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-3 text-lg leading-normal text-muted-foreground">{subtitle}</p>
            )}
            <div className="mt-8">{children}</div>
          </div>
        </div>

        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Traballo ·{" "}
          <Link href="/cgu" className="hover:text-foreground">
            Conditions
          </Link>{" "}
          ·{" "}
          <Link href="/confidentialite" className="hover:text-foreground">
            Confidentialité
          </Link>
        </p>
      </div>

      <div className="hidden p-4 pl-0 lg:block">
        <div className="dark sticky top-4 flex h-[calc(100dvh-2rem)] flex-col justify-end overflow-hidden rounded-[2.5rem] bg-background p-12 text-foreground">
          <Image
            src="/photos/artisan-regard.webp"
            alt=""
            fill
            priority
            sizes="50vw"
            className="photo-drift object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1c0f08f2] via-[#1c0f0880] via-45% to-transparent"
          />
          <p className="title-xl relative max-w-[8em]">
            Vous faites le&nbsp;chantier. On&nbsp;fait le&nbsp;reste.
          </p>
          <p className="relative mt-5 max-w-[26em] text-lg leading-normal">
            Votre site, vos factures et vos rendez-vous au même endroit.
            Sans engagement.
          </p>
        </div>
      </div>
    </div>
  );
}
