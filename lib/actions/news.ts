"use server";

import { safeUrl } from "@/lib/safe-url";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";
import { Prisma } from "@/lib/generated/prisma/client";

export type FormActionState = { error?: string } | undefined;

function readNewsForm(formData: FormData) {
  const str = (k: string) => String(formData.get(k) ?? "").trim();
  const publishedAtRaw = str("publishedAt");
  return {
    slug: str("slug"),
    title: str("title"),
    excerpt: str("excerpt"),
    body: str("body"),
    category: str("category"),
    coverImageUrl: safeUrl(str("coverImageUrl"), "coverImageUrl") || null,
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

export async function createNewsPost(_prevState: FormActionState, formData: FormData): Promise<FormActionState> {
  await requireAdmin();
  try {
    await prisma.newsPost.create({ data: readNewsForm(formData) });
  } catch (error) {
    return duplicateSlugError(error);
  }
  revalidatePath("/admin/news");
  revalidatePath("/", "layout"); // public pages are cached; refresh them all
  revalidatePath("/news");
  redirect("/admin/news");
}

export async function updateNewsPost(
  id: string,
  _prevState: FormActionState,
  formData: FormData,
): Promise<FormActionState> {
  await requireAdmin();
  try {
    await prisma.newsPost.update({ where: { id }, data: readNewsForm(formData) });
  } catch (error) {
    return duplicateSlugError(error);
  }
  revalidatePath("/admin/news");
  revalidatePath("/", "layout"); // public pages are cached; refresh them all
  revalidatePath("/news");
  redirect("/admin/news");
}

export async function deleteNewsPost(id: string) {
  await requireAdmin();
  await prisma.newsPost.delete({ where: { id } });
  revalidatePath("/admin/news");
  revalidatePath("/", "layout"); // public pages are cached; refresh them all
  revalidatePath("/news");
}
