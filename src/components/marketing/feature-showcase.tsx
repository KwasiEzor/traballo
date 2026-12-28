import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProductFrame } from "@/components/marketing/product-frame";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

export interface ShowcaseItem {
  id: string;
  title: string;
  description: string;
  points: string[];
  frameUrl: string;
  visual: React.ReactNode;
}

export function FeatureShowcase({ items }: { items: ShowcaseItem[] }) {
  return (
    <div className="space-y-24">
      {items.map((item, i) => (
        <div
          key={item.id}
          id={item.id}
          className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-2 lg:gap-16"
        >
          <div className={cn("min-w-0", i % 2 === 1 && "lg:order-2")}>
            <Reveal delay={0.05}>
              <h2 className="title-lg text-foreground">
                {item.title}
              </h2>
              <p className="mt-4 text-lg leading-normal text-muted-foreground text-pretty">
                {item.description}
              </p>
            </Reveal>
            <RevealGroup as="ul" className="mt-6 space-y-3">
              {item.points.map((p) => (
                <RevealItem as="li" key={p} className="flex gap-3 text-[17px]">
                  <Check className="mt-0.5 size-5 shrink-0 text-primary" />
                  <span className="text-foreground">{p}</span>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <Reveal
            className={cn("min-w-0", i % 2 === 1 && "lg:order-1")}
            delay={0.15}
            y={28}
          >
            <ProductFrame url={item.frameUrl}>{item.visual}</ProductFrame>
          </Reveal>
        </div>
      ))}
    </div>
  );
}
