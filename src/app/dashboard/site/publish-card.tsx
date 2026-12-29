"use client";

import * as React from "react";
import { toast } from "sonner";
import { Check, Copy, ExternalLink, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { setSitePublished } from "./actions";

export function PublishCard({
  slug,
  rootDomain,
  initialPublished,
}: {
  slug: string;
  rootDomain: string;
  initialPublished: boolean;
}) {
  const [published, setPublished] = React.useState(initialPublished);
  const [pending, startTransition] = React.useTransition();
  const [copied, setCopied] = React.useState(false);

  const url = `https://${slug}.${rootDomain}`;

  function toggle(next: boolean) {
    setPublished(next); // optimistic
    startTransition(async () => {
      const res = await setSitePublished(next);
      if (res.error) {
        setPublished(!next); // revert
        toast.error(res.error);
        return;
      }
      toast.success(
        next ? "Votre site est en ligne." : "Votre site est hors ligne.",
      );
    });
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("Copie impossible.");
    }
  }

  return (
    <section
      className={cn(
        "flex flex-wrap items-center justify-between gap-x-6 gap-y-4 rounded-2xl px-6 py-5",
        published ? "bg-card" : "bg-helmet text-helmet-foreground",
      )}
    >
      <div className="min-w-0">
        <h2 className="flex items-center gap-2.5 text-2xl font-bold">
          {published && (
            <span
              className="size-3 shrink-0 rounded-full bg-success"
              aria-hidden
            />
          )}
          {published
            ? "Votre site est en ligne"
            : "Votre site attend votre accord"}
          {pending && <Loader2 className="size-5 animate-spin" />}
        </h2>
        <p className={cn("mt-1", published && "text-muted-foreground")}>
          {published
            ? "Vos clients peuvent le voir à cette adresse."
            : "Vous seul pouvez le voir. Relisez-le, puis publiez-le."}
        </p>
        <div className="flex items-center gap-1.5">
          <span className="min-w-0 break-all font-semibold">
            {slug}.{rootDomain}
          </span>
          <button
            type="button"
            onClick={copy}
            className="grid size-11 shrink-0 place-items-center rounded-md hover:bg-foreground/5"
            aria-label="Copier l'adresse"
          >
            {copied ? (
              <Check className="size-5" />
            ) : (
              <Copy className="size-5" />
            )}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {published && (
          <Button asChild variant="outline">
            <a href={url} target="_blank" rel="noopener noreferrer">
              Voir <ExternalLink className="size-4" />
            </a>
          </Button>
        )}
        <Button
          type="button"

          variant={published ? "outline" : "primary"}
          className={cn(
            !published && "bg-[#23140b] text-white hover:bg-[#23140b]/85",
          )}
          disabled={pending}
          onClick={() => toggle(!published)}
        >
          {pending && <Loader2 className="size-4 animate-spin" />}
          {published ? "Mettre hors ligne" : "Publier mon site"}
        </Button>
      </div>
    </section>
  );
}
