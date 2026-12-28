import * as React from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export function PageHeader({
  title,
  description,
  actions,
  back,
  className,
}: {
  title: string;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  /** Parent page, shown as a back link above the title. */
  back?: { label: string; href: string };
  className?: string;
}) {
  return (
    <div className={cn("mb-6", className)}>
      {back && (
        <Link
          href={back.href}
          className="-ml-1.5 mb-1 inline-flex min-h-11 items-center gap-1 rounded-md pr-2 font-medium text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="size-5" />
          {back.label}
        </Link>
      )}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <div className="min-w-0">
          <h1 className="text-balance break-words text-[2rem] font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-[2.5rem]">
            {title}
          </h1>
          {description && <p className="mt-1.5 text-muted-foreground">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap gap-2.5">{actions}</div>}
      </div>
    </div>
  );
}
