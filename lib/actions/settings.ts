"use server";

import { safeUrl } from "@/lib/safe-url";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";
import { SETTINGS_ID } from "@/lib/constants";

export async function saveGeneralSettings(formData: FormData) {
  await requireAdmin();
  const str = (k: string) => String(formData.get(k) ?? "").trim();
  const headlines = str("breakingNewsHeadlines")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  const fields = {
    liveStreamUrl: safeUrl(str("liveStreamUrl"), "liveStreamUrl"),
    breakingNewsSource: str("breakingNewsSource"),
    breakingNewsHeadlines: headlines,
    youtube: safeUrl(str("youtube"), "youtube"),
    youtubeChannelId: str("youtubeChannelId"),
    instagram: safeUrl(str("instagram"), "instagram"),
    x: safeUrl(str("x"), "x"),
    facebook: safeUrl(str("facebook"), "facebook"),
    contactEmail: str("contactEmail"),
    advertiseEmail: str("advertiseEmail"),
    donationsEmail: str("donationsEmail"),
    contactPhone: str("contactPhone"),
    whatsapp: str("whatsapp"),
    address: str("address"),
    announcementText: str("announcementText") || null,
  };

  await prisma.siteSettings.upsert({
    where: { id: SETTINGS_ID },
    update: fields,
    create: {
      id: SETTINGS_ID,
      ...fields,
      foundationMission: "",
      foundationTagline: "",
      donateEnabled: false,
    },
  });

  revalidatePath("/admin/settings");
  revalidatePath("/", "layout");
}
