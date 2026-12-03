import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/security";

const ID_RE = /^[a-z0-9]{20,32}$/; // Prisma cuid

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const home = new URL("/", request.url);
  if (!ID_RE.test(id)) return NextResponse.redirect(home, 302);

  // Count at most a few clicks per visitor per minute so reloading the link
  // cannot inflate an advertiser's click numbers; the visitor is still sent on.
  const countable = await rateLimit("AD_CLICK_LIMITER", `adclick:${clientIp(request.headers)}:${id}`);

  const ad = countable
    ? await prisma.advert.update({ where: { id }, data: { clicks: { increment: 1 } } }).catch(() => null)
    : await prisma.advert.findUnique({ where: { id }, select: { linkUrl: true } }).catch(() => null);

  return NextResponse.redirect(ad?.linkUrl || home, 302);
}
