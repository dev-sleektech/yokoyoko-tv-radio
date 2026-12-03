"use server";

import { safeUrl } from "@/lib/safe-url";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";
import { SETTINGS_ID } from "@/lib/constants";

export async function saveFoundationSettings(formData: FormData) {
  await requireAdmin();
  const str = (k: string) => String(formData.get(k) ?? "").trim();

  await prisma.siteSettings.upsert({
    where: { id: SETTINGS_ID },
    update: {
      foundationMission: str("foundationMission"),
      foundationTagline: str("foundationTagline"),
      donateEnabled: formData.get("donateEnabled") === "on",
      donateUrl: safeUrl(str("donateUrl"), "donateUrl") || null,
    },
    create: {
      id: SETTINGS_ID,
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
      foundationMission: str("foundationMission"),
      foundationTagline: str("foundationTagline"),
      donateEnabled: formData.get("donateEnabled") === "on",
      donateUrl: safeUrl(str("donateUrl"), "donateUrl") || null,
    },
  });

  revalidatePath("/admin/foundation");

  revalidatePath("/", "layout"); // public pages are cached; refresh them all
  revalidatePath("/foundation");
}

function readCauseForm(formData: FormData) {
  const str = (k: string) => String(formData.get(k) ?? "").trim();
  return {
    title: str("title"),
    description: str("description"),
    order: Number(str("order") || 0),
  };
}

export async function createFoundationCause(formData: FormData) {
  await requireAdmin();
  await prisma.foundationCause.create({ data: readCauseForm(formData) });
  revalidatePath("/admin/foundation");
  revalidatePath("/", "layout"); // public pages are cached; refresh them all
  revalidatePath("/foundation");
  redirect("/admin/foundation");
}

export async function updateFoundationCause(id: string, formData: FormData) {
  await requireAdmin();
  await prisma.foundationCause.update({ where: { id }, data: readCauseForm(formData) });
  revalidatePath("/admin/foundation");
  revalidatePath("/", "layout"); // public pages are cached; refresh them all
  revalidatePath("/foundation");
  redirect("/admin/foundation");
}

export async function deleteFoundationCause(id: string) {
  await requireAdmin();
  await prisma.foundationCause.delete({ where: { id } });
  revalidatePath("/admin/foundation");
  revalidatePath("/", "layout"); // public pages are cached; refresh them all
  revalidatePath("/foundation");
}
