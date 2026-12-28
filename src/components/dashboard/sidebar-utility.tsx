import { ExternalLink, LifeBuoy } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";

/**
 * Secondary links at the foot of the sidebar. No hooks here, so
 * it renders in both the server-side aside and the client mobile drawer.
 */
export function SidebarUtility({
  siteUrl,
  sitePublished,
  onNavigate,
}: {
  siteUrl: string;
  sitePublished: boolean;
  onNavigate?: () => void;
}) {
  const cls =
    "flex min-h-11 items-center gap-3 rounded-lg px-3.5 font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground";

  return (
    <div className="flex flex-col">
      {sitePublished && (
        <a
          href={siteUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onNavigate}
          className={cls}
        >
          <ExternalLink className="size-5 shrink-0" />
          Voir mon site
        </a>
      )}
      <div className="flex items-center justify-between gap-2">
        <a href="mailto:aide@traballo.pro" onClick={onNavigate} className={`${cls} flex-1`}>
          <LifeBuoy className="size-5 shrink-0" />
          Aide &amp; support
        </a>
        <ThemeToggle className="hover:bg-sidebar-accent" />
      </div>
    </div>
  );
}
