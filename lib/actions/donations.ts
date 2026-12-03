"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";

function readDonationForm(formData: FormData) {
  const str = (k: string) => String(formData.get(k) ?? "").trim();
  const dollars = Number(str("amount") || 0);
  return {
    donorName: str("donorName") || "Anonymous",
    email: str("email") || null,
    location: str("location") || null,
    amountCents: Math.round(dollars * 100),
    donatedAt: new Date(str("donatedAt")),
    note: str("note") || null,
  };
}

export async function createDonation(formData: FormData) {
  await requireAdmin();
  await prisma.donation.create({ data: readDonationForm(formData) });
  revalidatePath("/admin/donations");
  revalidatePath("/", "layout"); // public pages are cached; refresh them all
  revalidatePath("/admin");
  redirect("/admin/donations");
}

export async function updateDonation(id: string, formData: FormData) {
  await requireAdmin();
  await prisma.donation.update({ where: { id }, data: readDonationForm(formData) });
  revalidatePath("/admin/donations");
  revalidatePath("/", "layout"); // public pages are cached; refresh them all
  revalidatePath("/admin");
  redirect("/admin/donations");
}

export async function deleteDonation(id: string) {
  await requireAdmin();
  await prisma.donation.delete({ where: { id } });
  revalidatePath("/admin/donations");
  revalidatePath("/", "layout"); // public pages are cached; refresh them all
  revalidatePath("/admin");
}
