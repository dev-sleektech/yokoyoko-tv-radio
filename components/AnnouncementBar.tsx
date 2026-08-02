"use client";

import { useState } from "react";
import { announcements } from "@/lib/data";

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed || announcements.length === 0) return null;

  return (
    <div className="brand-gradient-bg relative flex items-center justify-center gap-3 px-10 py-2 text-center text-sm font-medium text-background">
      <span className="hidden sm:inline">📢</span>
      <span className="truncate">{announcements[0]}</span>
      <button
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-3 text-background/80 hover:text-background"
      >
        ✕
      </button>
    </div>
  );
}
