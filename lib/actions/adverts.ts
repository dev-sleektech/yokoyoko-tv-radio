"use server";

import { safeUrl } from "@/lib/safe-url";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";
import { AdPlacement } from "@/lib/generated/prisma/client";

function readAdvertForm(formData: FormData) {
  const str = (k: string) => String(formData.get(k) ?? "").trim();
  return {
    advertiser: str("advertiser"),
    imageUrl: safeUrl(str("imageUrl"), "imageUrl"),
    linkUrl: safeUrl(str("linkUrl"), "linkUrl"),
    placement: str("placement") as AdPlacement,
    startDate: new Date(str("startDate")),
    endDate: new Date(str("endDate")),
    active: formData.get("active") === "on",
  };
}

export async function createAdvert(formData: FormData) {
  await requireAdmin();
  await prisma.advert.create({ data: readAdvertForm(formData) });
  revalidatePath("/admin/adverts");
  revalidatePath("/", "layout"); // public pages are cached; refresh them all
  redirect("/admin/adverts");
}

export async function updateAdvert(id: string, formData: FormData) {
  await requireAdmin();
  await prisma.advert.update({ where: { id }, data: readAdvertForm(formData) });
  revalidatePath("/admin/adverts");
  revalidatePath("/", "layout"); // public pages are cached; refresh them all
  redirect("/admin/adverts");
}

export async function deleteAdvert(id: string) {
  await requireAdmin();
  await prisma.advert.delete({ where: { id } });
  revalidatePath("/admin/adverts");
  revalidatePath("/", "layout"); // public pages are cached; refresh them all
}
