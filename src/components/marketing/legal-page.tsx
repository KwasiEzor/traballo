import * as React from "react";
import Link from "next/link";
import { Section } from "@/components/marketing/section";

export function LegalPage({
  title,
  updatedAt,
  children,
  toc,
}: {
  title: string;
  updatedAt: string;
  toc?: { id: string; label: string }[];
  children: React.ReactNode;
}) {
  return (
    <Section className="pt-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="title-lg text-foreground">
          {title}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Dernière mise à jour : {updatedAt}
        </p>

        {toc && (
          <nav className="mt-8 rounded-2xl bg-card p-6">
            <p className="text-lg font-bold text-foreground">
              Sommaire
            </p>
            <ol className="mt-3 space-y-1.5 text-sm">
              {toc.map((t, i) => (
                <li key={t.id}>
                  <a
                    href={`#${t.id}`}
                    className="text-primary hover:underline"
                  >
                    {i + 1}. {t.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="mt-10 space-y-10">{children}</div>

        <div className="mt-14 rounded-2xl bg-card p-6 text-muted-foreground">
          Une question sur ce document ?{" "}
          <Link href="/contact" className="font-medium text-primary hover:underline">
            Contactez-nous
          </Link>
          .
        </div>
      </div>
    </Section>
  );
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="font-display text-2xl font-bold text-foreground">
        {title}
      </h2>
      <div className="mt-3 space-y-3 text-base leading-relaxed text-foreground/80">
        {children}
      </div>
    </section>
  );
}
