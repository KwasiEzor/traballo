import * as React from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Mascot, type MascotPose } from "@/components/shared/mascot";

export function EmptyState({
  icon: Icon,
  mascotPose,
  title,
  description,
  action,
  className,
}: {
  icon?: LucideIcon;
  mascotPose?: MascotPose;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-3xl bg-card px-6 py-14 text-center",
        className
      )}
    >
      {mascotPose ? (
        <Mascot pose={mascotPose} size={190} />
      ) : Icon ? (
        <Icon className="size-10 text-muted-foreground" />
      ) : null}
      <h2 className="mt-5 text-[1.75rem] font-extrabold leading-tight">{title}</h2>
      {description && (
        <p className="mt-2 max-w-md text-[17px] leading-normal text-muted-foreground">
          {description}
        </p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
