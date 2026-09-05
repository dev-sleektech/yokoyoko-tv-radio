"use server";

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
    liveStreamUrl: str("liveStreamUrl"),
    breakingNewsSource: str("breakingNewsSource"),
    breakingNewsHeadlines: headlines,
    youtube: str("youtube"),
    youtubeChannelId: str("youtubeChannelId"),
    instagram: str("instagram"),
    x: str("x"),
    facebook: str("facebook"),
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
