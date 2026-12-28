import { ExternalLink, LifeBuoy } from "lucide-react";

/**
 * Secondary links at the foot of the sidebar. Plain component (no hooks) so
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
    <div className="flex flex-col ">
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
      <a href="mailto:aide@traballo.pro" onClick={onNavigate} className={cls}>
        <LifeBuoy className="size-5 shrink-0" />
        Aide &amp; support
      </a>
    </div>
  );
}
