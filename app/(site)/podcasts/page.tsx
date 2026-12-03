import { Fragment } from "react";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { AdPlacement } from "@/lib/generated/prisma/client";
import AdSlot from "@/components/AdSlot";
import { formatDate, formatDuration } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
// Rebuilt at most every 10 minutes so advert flight dates (and today's
// schedule on the homepage) take effect without anyone saving in the admin.
export const revalidate = 600;

export const metadata = pageMetadata({
  title: "Podcast Episodes",
  description: "Catch up on past episodes from YokoYoko TV & Radio.",
  path: "/podcasts",
});

export default async function PodcastsPage() {
  const episodes = await prisma.podcastEpisode.findMany({
    where: { published: true, publishedAt: { lte: new Date() } },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="font-serif text-4xl italic sm:text-5xl">Podcast Episodes</h1>

      {episodes.length === 0 ? (
        <p className="mt-10 text-sm text-foreground/55">No episodes published yet. Check back soon.</p>
      ) : (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {episodes.map((ep, i) => (
            <Fragment key={ep.id}>
              <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface">
                {ep.coverImageUrl && (
                  <div className="relative aspect-video w-full bg-surface-2">
                    <Image src={ep.coverImageUrl} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-foreground/45">{ep.category}</p>
                  <h2 className="mt-2 font-semibold leading-snug">{ep.title}</h2>
                  <p className="mt-2 flex-1 text-sm text-foreground/60">{ep.summary}</p>
                  <div className="mt-4 flex items-center justify-between text-xs text-foreground/45">
                    <span>{ep.publishedAt ? formatDate(ep.publishedAt) : ""}</span>
                    <span>{formatDuration(ep.durationMin)}</span>
                  </div>
                  {ep.audioUrl ? (
                    <audio controls src={ep.audioUrl} className="mt-4 w-full" />
                  ) : (
                    <span className="mt-4 flex cursor-not-allowed items-center justify-center gap-2 rounded-full border border-border py-2 text-sm font-semibold text-foreground/35">
                      Coming Soon
                    </span>
                  )}
                </div>
              </div>
              {i === 2 && <AdSlot placement={AdPlacement.PODCASTS_INLINE} />}
            </Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
