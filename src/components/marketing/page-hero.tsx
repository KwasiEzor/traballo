import * as React from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";
import { Mascot, type MascotPose } from "@/components/shared/mascot";

/** Opening of every inner page: one big sentence, the mascot on the side. */
export function PageHero({
  title,
  lede,
  pose = "welcome",
  children,
  className,
}: {
  title: React.ReactNode;
  lede?: React.ReactNode;
  pose?: MascotPose;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("bg-background", className)}>
      <div className="container-page flex items-center justify-between gap-12 pt-10 pb-14 sm:pt-16 sm:pb-20">
        <Reveal className="max-w-3xl">
          <h1 className="title-xl text-foreground">{title}</h1>
          {lede && (
            <p className="mt-6 max-w-[34em] text-lg leading-normal text-foreground/80 text-pretty sm:text-xl">
              {lede}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </Reveal>
        <Mascot pose={pose} size={230} className="hidden md:block" />
      </div>
    </section>
  );
}
