import { cache } from "react";
import { prisma } from "@/lib/prisma";
import { SETTINGS_ID } from "@/lib/constants";
import type { SiteSettings } from "@/lib/generated/prisma/client";

// Used only if the SiteSettings row hasn't been created yet (e.g. before the
// first `npm run db:seed`). Never written back to the database implicitly, so
// an admin always sees exactly what's stored, not a silently-injected default.
const DEFAULT_SETTINGS: Omit<SiteSettings, "id" | "createdAt" | "updatedAt"> = {
  liveStreamUrl: "",
  breakingNewsSource: "",
  breakingNewsHeadlines: [],
  youtube: "",
  youtubeChannelId: "",
  instagram: "",
  x: "",
  facebook: "",
  contactEmail: "",
  advertiseEmail: "",
  donationsEmail: "",
  contactPhone: "",
  whatsapp: "",
  address: "",
  foundationMission: "",
  foundationTagline: "",
  donateEnabled: false,
  donateUrl: null,
  announcementText: null,
};

export const getSiteSettings = cache(async () => {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: SETTINGS_ID },
  });
  return settings ?? { id: SETTINGS_ID, createdAt: new Date(), updatedAt: new Date(), ...DEFAULT_SETTINGS };
});
