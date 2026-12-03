"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";
import { Weekday } from "@/lib/generated/prisma/client";

function readScheduleForm(formData: FormData) {
  const str = (k: string) => String(formData.get(k) ?? "").trim();
  return {
    day: str("day") as Weekday,
    startTime: str("startTime"),
    endTime: str("endTime"),
    show: str("show"),
    host: str("host"),
    order: Number(str("order") || 0),
  };
}

export async function createScheduleSlot(formData: FormData) {
  await requireAdmin();
  await prisma.scheduleSlot.create({ data: readScheduleForm(formData) });
  revalidatePath("/admin/schedule");
  revalidatePath("/", "layout"); // public pages are cached; refresh them all
  revalidatePath("/schedule");
  revalidatePath("/");
  redirect("/admin/schedule");
}

export async function updateScheduleSlot(id: string, formData: FormData) {
  await requireAdmin();
  await prisma.scheduleSlot.update({ where: { id }, data: readScheduleForm(formData) });
  revalidatePath("/admin/schedule");
  revalidatePath("/", "layout"); // public pages are cached; refresh them all
  revalidatePath("/schedule");
  revalidatePath("/");
  redirect("/admin/schedule");
}

export async function deleteScheduleSlot(id: string) {
  await requireAdmin();
  await prisma.scheduleSlot.delete({ where: { id } });
  revalidatePath("/admin/schedule");
  revalidatePath("/", "layout"); // public pages are cached; refresh them all
  revalidatePath("/schedule");
  revalidatePath("/");
}
