import type { LucideIcon } from "lucide-react";
import {
  House,
  Bell,
  ReceiptText,
  Users,
  CalendarDays,
  Globe,
  MessagesSquare,
  Settings,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  exact?: boolean;
  /** Show the unread notification count next to the label. */
  showUnread?: boolean;
}

export const DASHBOARD_NAV: NavItem[] = [
  { label: "Aujourd'hui", href: "/dashboard", icon: House, exact: true },
  { label: "Agenda", href: "/dashboard/appointments", icon: CalendarDays },
  { label: "Factures", href: "/dashboard/invoices", icon: ReceiptText },
  { label: "Clients", href: "/dashboard/clients", icon: Users },
  { label: "Mon site", href: "/dashboard/site", icon: Globe },
  { label: "Assistant", href: "/dashboard/agent", icon: MessagesSquare },
  { label: "Notifications", href: "/dashboard/notifications", icon: Bell, showUnread: true },
  { label: "Paramètres", href: "/dashboard/settings", icon: Settings },
];
