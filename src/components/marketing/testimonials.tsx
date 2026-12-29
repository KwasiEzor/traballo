"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { SectionIntro } from "@/components/marketing/section";
import { TESTIMONIALS } from "@/lib/marketing/content";

const TONES = [
  "bg-action text-action-foreground",
  "bg-card text-card-foreground",
  "bg-helmet text-helmet-foreground",
];

/** All testimonials in a native scroll-snap row: swipe, scroll or arrows. */
export function Testimonials({ title }: { title: string }) {
  const rowRef = React.useRef<HTMLUListElement>(null);

  function move(direction: 1 | -1) {
    const row = rowRef.current;
    const card = row?.firstElementChild as HTMLElement | null;
    if (!row || !card) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollBy({
      left: direction * (card.offsetWidth + 20),
      behavior: reduced ? "auto" : "smooth",
    });
  }

  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <SectionIntro title={title} />
        <div className="hidden gap-2 sm:flex">
          <Button
            variant="secondary"
            size="icon"
            className="size-12"
            aria-label="Témoignages précédents"
            onClick={() => move(-1)}
          >
            <ChevronLeft className="size-6" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="size-12"
            aria-label="Témoignages suivants"
            onClick={() => move(1)}
          >
            <ChevronRight className="size-6" />
          </Button>
        </div>
      </div>

      <ul
        ref={rowRef}
        tabIndex={0}
        aria-label="Témoignages d'artisans"
        className="-mx-5 mt-9 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-3 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {TESTIMONIALS.map((t, i) => (
          <li
            key={t.name}
            className="w-[min(82vw,22rem)] shrink-0 snap-start lg:w-[calc((100%-2.5rem)/3)]"
          >
            <figure
              className={cn("flex h-full flex-col rounded-3xl p-7", TONES[i % TONES.length])}
            >
              <blockquote className="font-display text-[1.75rem] leading-[1.12] font-bold text-pretty">
                « {t.quote} »
              </blockquote>
              <figcaption className="mt-auto pt-7">
                <span className="block font-bold">{t.name}</span>
                <span className="block text-[15px] opacity-80">
                  {t.role}, {t.location}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
