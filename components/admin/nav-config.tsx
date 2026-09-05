import type { ReactNode } from "react";

// One accent color per section, reused for the sidebar icon and the dashboard
// stat card badge, so a section is recognizable by color at a glance.
export type AdminSection = {
  href: string;
  label: string;
  icon: ReactNode;
  badgeClass: string; // icon badge background + text color
  dotClass: string; // small sidebar dot color
};

const iconProps = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const ADMIN_SECTIONS: AdminSection[] = [
  {
    href: "/admin",
    label: "Dashboard",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
    badgeClass: "bg-foreground/10 text-foreground",
    dotClass: "bg-foreground/40",
  },
  {
    href: "/admin/adverts",
    label: "Adverts",
    icon: (
      <svg {...iconProps}>
        <path d="M3 11v2a2 2 0 0 0 2 2h1l2 6h2l-1.5-6H14l6 4V5l-6 4H6a2 2 0 0 0-2 2Z" />
        <path d="M14 9v6" />
      </svg>
    ),
    badgeClass: "bg-amber-500/15 text-amber-600",
    dotClass: "bg-amber-500",
  },
  {
    href: "/admin/news",
    label: "News",
    icon: (
      <svg {...iconProps}>
        <path d="M4 4h13a3 3 0 0 1 3 3v12a1 1 0 0 1-1.6.8L16 18H6a2 2 0 0 1-2-2V4Z" />
        <path d="M7 8h9M7 11h9M7 14h5" />
      </svg>
    ),
    badgeClass: "bg-blue-500/15 text-blue-600",
    dotClass: "bg-blue-500",
  },
  {
    href: "/admin/podcasts",
    label: "Podcasts",
    icon: (
      <svg {...iconProps}>
        <rect x="9" y="2" width="6" height="12" rx="3" />
        <path d="M5 11a7 7 0 0 0 14 0M12 18v4M9 22h6" />
      </svg>
    ),
    badgeClass: "bg-violet-500/15 text-violet-600",
    dotClass: "bg-violet-500",
  },
  {
    href: "/admin/schedule",
    label: "Schedule",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4" />
      </svg>
    ),
    badgeClass: "bg-emerald-500/15 text-emerald-600",
    dotClass: "bg-emerald-500",
  },
  {
    href: "/admin/foundation",
    label: "Foundation",
    icon: (
      <svg {...iconProps}>
        <path d="M12 21s-7-4.6-9.5-9.1C.8 8.5 2.3 5 6 5c2 0 3.3 1 4 2.1C10.7 6 12 5 14 5c3.7 0 5.2 3.5 3.5 6.9C19 16.4 12 21 12 21Z" />
      </svg>
    ),
    badgeClass: "bg-rose-500/15 text-rose-600",
    dotClass: "bg-rose-500",
  },
  {
    href: "/admin/donations",
    label: "Donations",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v10M9.5 9.5c0-1.4 1.1-2.5 2.5-2.5s2.5.9 2.5 2c0 2-5 1.5-5 3.5 0 1.1 1.1 2 2.5 2s2.5-1.1 2.5-2.5" />
      </svg>
    ),
    badgeClass: "bg-teal-500/15 text-teal-600",
    dotClass: "bg-teal-500",
  },
  {
    href: "/admin/settings",
    label: "Settings",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" />
      </svg>
    ),
    badgeClass: "bg-slate-500/15 text-slate-600",
    dotClass: "bg-slate-500",
  },
];
