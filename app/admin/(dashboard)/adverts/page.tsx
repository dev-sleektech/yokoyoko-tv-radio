import { requireAdmin } from "@/lib/admin-guard";
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import DeleteButton from "@/components/admin/DeleteButton";
import { deleteAdvert } from "@/lib/actions/adverts";

const PLACEMENT_LABELS: Record<string, string> = {
  HOME_HERO: "Home: Hero",
  HOME_SIDEBAR: "Home: Sidebar",
  NEWS_INLINE: "News: Inline",
  PODCASTS_INLINE: "Podcasts: Inline",
  SCHEDULE_SIDEBAR: "Schedule: Sidebar",
};

export default async function AdvertsPage() {
  await requireAdmin(); // per-page check, independent of middleware and layout
  const adverts = await prisma.advert.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <AdminPageHeader
        title="Adverts"
        description="Manage ad creatives, placement, and flight dates."
        action={
          <Link
            href="/admin/adverts/new"
            className="rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background hover:opacity-90"
          >
            + Add Advert
          </Link>
        }
      />

      {adverts.length === 0 ? (
        <p className="text-sm text-foreground/60">No adverts yet.</p>
      ) : (
        <div className="space-y-3">
          {adverts.map((ad) => (
            <div
              key={ad.id}
              className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4"
            >
              {ad.imageUrl ? (
                <Image
                  src={ad.imageUrl}
                  alt={ad.advertiser}
                  width={80}
                  height={50}
                  className="h-12 w-20 shrink-0 rounded-lg object-cover"
                />
              ) : (
                <div className="h-12 w-20 shrink-0 rounded-lg bg-surface-2" />
              )}

              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{ad.advertiser}</p>
                <p className="text-xs text-foreground/60">
                  {PLACEMENT_LABELS[ad.placement] ?? ad.placement} ·{" "}
                  {ad.active ? "Active" : "Paused"} · {ad.impressions} impressions · {ad.clicks} clicks
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-4">
                <Link
                  href={`/admin/adverts/${ad.id}/edit`}
                  className="text-sm font-medium text-foreground/70 hover:text-foreground"
                >
                  Edit
                </Link>
                <DeleteButton action={deleteAdvert.bind(null, ad.id)} confirmText={`Delete the "${ad.advertiser}" advert?`} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
