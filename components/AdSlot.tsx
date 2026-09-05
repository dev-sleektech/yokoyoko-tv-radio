import { after } from "next/server";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { AdPlacement } from "@/lib/generated/prisma/client";

const ABOVE_FOLD_PLACEMENTS: AdPlacement[] = [AdPlacement.HOME_HERO, AdPlacement.HOME_SIDEBAR];

export default async function AdSlot({ placement, className = "" }: { placement: AdPlacement; className?: string }) {
  const now = new Date();
  const [ad] = await prisma.advert.findMany({
    where: { placement, active: true, startDate: { lte: now }, endDate: { gte: now } },
    orderBy: [{ impressions: "asc" }, { createdAt: "asc" }], // least-shown-first rotation
    take: 1,
  });

  if (!ad) return null;

  // Fire-and-forget: counts the impression without delaying the response.
  after(() =>
    prisma.advert.update({ where: { id: ad.id }, data: { impressions: { increment: 1 } } }).catch(() => {}),
  );

  return (
    <a
      href={`/api/ads/${ad.id}/click`}
      target="_blank"
      rel="noopener sponsored"
      className={`group block overflow-hidden rounded-2xl border border-border bg-surface transition-shadow hover:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.15)] ${className}`}
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface-2">
        <Image
          src={ad.imageUrl}
          alt={ad.advertiser}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          priority={ABOVE_FOLD_PLACEMENTS.includes(placement)}
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex items-center justify-between px-4 py-2.5">
        <span className="truncate text-xs font-medium text-foreground/70">{ad.advertiser}</span>
        <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wide text-foreground/35">Sponsored</span>
      </div>
    </a>
  );
}
