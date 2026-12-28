"use client";

import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { SidebarUtility } from "@/components/dashboard/sidebar-utility";
import { SidebarUser } from "@/components/dashboard/sidebar-user";
import { SetupChecklist } from "@/components/dashboard/setup-checklist";
import { UpgradeButton } from "@/components/dashboard/upgrade-cta";
import type { DashboardChrome } from "@/lib/dashboard/chrome";

export function SidebarContent({
  name,
  plan,
  chrome,
  unread = 0,
  onNavigate,
}: {
  name: string;
  plan: string;
  chrome: DashboardChrome;
  unread?: number;
  onNavigate?: () => void;
}) {
  const { setup } = chrome;

  return (
    <div className="flex h-full flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-2">
        <SidebarNav onNavigate={onNavigate} unread={unread} />
        {!setup.complete && (
          <div className="mt-6">
            <SetupChecklist
              steps={setup.steps}
              doneCount={setup.doneCount}
              total={setup.total}
              onNavigate={onNavigate}
            />
          </div>
        )}
      </div>

      <div className="space-y-4 px-4 pb-5 pt-3">
        <SidebarUtility
          siteUrl={chrome.siteUrl}
          sitePublished={chrome.sitePublished}
          onNavigate={onNavigate}
        />
        <UpgradeButton plan={plan} variant="helmet" className="w-full" />
        <SidebarUser name={name} plan={plan} />
      </div>
    </div>
  );
}
