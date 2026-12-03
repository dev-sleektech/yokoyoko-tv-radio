"use server";

import { safeUrl } from "@/lib/safe-url";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";
import { Prisma } from "@/lib/generated/prisma/client";
import type { FormActionState } from "@/lib/actions/news";

function readPodcastForm(formData: FormData) {
  const str = (k: string) => String(formData.get(k) ?? "").trim();
  const publishedAtRaw = str("publishedAt");
  const durationRaw = str("durationMin");
  return {
    slug: str("slug"),
    title: str("title"),
    summary: str("summary"),
    category: str("category"),
    audioUrl: safeUrl(str("audioUrl"), "audioUrl") || null,
    coverImageUrl: safeUrl(str("coverImageUrl"), "coverImageUrl") || null,
    durationMin: durationRaw ? Number(durationRaw) : null,
    published: formData.get("published") === "on",
    publishedAt: publishedAtRaw ? new Date(publishedAtRaw) : null,
  };
}

function duplicateSlugError(error: unknown): FormActionState {
  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
    return { error: "That slug is already in use. Pick a different one." };
  }
  throw error;
}

export async function createPodcastEpisode(
  _prevState: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  await requireAdmin();
  try {
    await prisma.podcastEpisode.create({ data: readPodcastForm(formData) });
  } catch (error) {
    return duplicateSlugError(error);
  }
  revalidatePath("/admin/podcasts");
  revalidatePath("/", "layout"); // public pages are cached; refresh them all
  revalidatePath("/podcasts");
  redirect("/admin/podcasts");
}

export async function updatePodcastEpisode(
  id: string,
  _prevState: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  await requireAdmin();
  try {
    await prisma.podcastEpisode.update({ where: { id }, data: readPodcastForm(formData) });
  } catch (error) {
    return duplicateSlugError(error);
  }
  revalidatePath("/admin/podcasts");
  revalidatePath("/", "layout"); // public pages are cached; refresh them all
  revalidatePath("/podcasts");
  redirect("/admin/podcasts");
}

export async function deletePodcastEpisode(id: string) {
  await requireAdmin();
  await prisma.podcastEpisode.delete({ where: { id } });
  revalidatePath("/admin/podcasts");
  revalidatePath("/", "layout"); // public pages are cached; refresh them all
  revalidatePath("/podcasts");
}
