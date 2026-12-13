import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  CalendarDays,
  ChartNoAxesColumn,
  Compass,
  LayoutDashboard,
  Library,
  ListChecks,
  Settings,
  Shield,
  Trophy,
  Users,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  badge?: string;
  /** Shown only to signed-in staff in a full deployment. */
  staffOnly?: boolean;
};

export type NavGroup = {
  caption: string;
  items: NavItem[];
};

export const primaryNav: NavGroup[] = [
  {
    caption: "Aaj ka kaam",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { href: "/learn", label: "Learn", icon: Compass },
      { href: "/planner", label: "Planner", icon: CalendarDays, badge: "Beta" },
    ],
  },
  {
    caption: "Padhai",
    items: [
      { href: "/library", label: "Library", icon: Library },
      { href: "/practice", label: "Practice", icon: ListChecks, badge: "Beta" },
      { href: "/progress", label: "Progress", icon: ChartNoAxesColumn },
    ],
  },
  {
    caption: "Saath mein",
    items: [
      { href: "/leaderboard", label: "Leaderboard", icon: Trophy, badge: "Demo" },
      { href: "/community", label: "Community", icon: Users, badge: "Soon" },
    ],
  },
];

export const footerNav: NavItem[] = [
  { href: "/profile", label: "Profile & settings", icon: Settings },
  { href: "/admin", label: "Admin CMS", icon: Shield },
  { href: "/about", label: "About & sources", icon: BookOpen },
];

export const mobileNav: NavItem[] = [
  { href: "/dashboard", label: "Home", icon: LayoutDashboard },
  { href: "/learn", label: "Learn", icon: Compass },
  { href: "/practice", label: "Practice", icon: ListChecks },
  { href: "/leaderboard", label: "League", icon: Trophy },
  { href: "/profile", label: "You", icon: Settings },
];

/** True when `pathname` is inside `href` (dashboard matches only itself). */
export const isActivePath = (pathname: string, href: string) =>
  href === "/dashboard" ? pathname === href : pathname.startsWith(href);
