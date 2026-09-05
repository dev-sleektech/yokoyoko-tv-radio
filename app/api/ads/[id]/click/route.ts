import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const ad = await prisma.advert
    .update({ where: { id }, data: { clicks: { increment: 1 } } })
    .catch(() => null);

  return NextResponse.redirect(ad?.linkUrl ?? new URL("/", request.url), 302);
}
