import * as React from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

export function Section({
  className,
  containerClassName,
  children,
  id,
  ...props
}: React.ComponentProps<"section"> & { containerClassName?: string }) {
  return (
    <section id={id} className={cn("py-16 sm:py-24", className)} {...props}>
      <div className={cn("container-page", containerClassName)}>{children}</div>
    </section>
  );
}

export function SectionIntro({
  title,
  lede,
  align = "left",
  className,
}: {
  title: React.ReactNode;
  lede?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "flex max-w-3xl flex-col gap-4",
        align === "center" && "mx-auto items-center text-center",
        className
      )}
    >
      <h2 className="title-lg text-foreground">{title}</h2>
      {lede && (
        <p className="text-lg leading-normal text-muted-foreground text-pretty">{lede}</p>
      )}
    </Reveal>
  );
}
