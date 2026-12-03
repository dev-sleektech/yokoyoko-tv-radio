import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
import { getCurrentWeekday, WEEKDAY_LABELS } from "@/lib/weekday";
import { AdPlacement } from "@/lib/generated/prisma/client";
import Hero from "@/components/home/Hero";
import AdSlot from "@/components/AdSlot";
import StoreBadges from "@/components/StoreBadges";
import { formatDate, formatDuration } from "@/lib/format";
import { SITE_SHORT_NAME } from "@/lib/constants";
// Rebuilt at most every 10 minutes so advert flight dates (and today's
// schedule on the homepage) take effect without anyone saving in the admin.
export const revalidate = 600;

export default async function Home() {
  const today = getCurrentWeekday();
  const [settings, todaysSlots, podcasts, news] = await Promise.all([
    getSiteSettings(),
    prisma.scheduleSlot.findMany({ where: { day: today }, orderBy: { order: "asc" } }),
    prisma.podcastEpisode.findMany({
      where: { published: true, publishedAt: { lte: new Date() } },
      orderBy: { publishedAt: "desc" },
      take: 3,
    }),
    prisma.newsPost.findMany({
      where: { published: true, publishedAt: { lte: new Date() } },
      orderBy: { publishedAt: "desc" },
      take: 2,
    }),
  ]);

  return (
    <div>
      <Hero
        liveStreamUrl={settings.liveStreamUrl}
        youtubeChannelId={settings.youtubeChannelId}
        youtube={settings.youtube}
        social={{ youtube: settings.youtube, instagram: settings.instagram, x: settings.x, facebook: settings.facebook }}
        sidebarAd={<AdSlot placement={AdPlacement.HOME_SIDEBAR} />}
      />

      <div className="mx-auto max-w-6xl px-5 py-6">
        <AdSlot placement={AdPlacement.HOME_HERO} />
      </div>

      {/* Today's schedule preview */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold">{WEEKDAY_LABELS[today]}&apos;s Lineup</h2>
            <Link href="/schedule" className="text-sm font-semibold text-brand hover:underline">
              Full schedule →
            </Link>
          </div>
          {todaysSlots.length === 0 ? (
            <p className="text-sm text-foreground/55">Nothing scheduled today. Check the full schedule for the week ahead.</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-3">
              {todaysSlots.map((slot) => (
                <div key={slot.id} className="rounded-xl border border-border bg-background p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                    {slot.startTime} – {slot.endTime}
                  </p>
                  <p className="mt-2 font-semibold">{slot.show}</p>
                  <p className="text-sm text-foreground/55">with {slot.host}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Latest podcasts */}
      {podcasts.length > 0 && (
        <section className="border-b border-border">
          <div className="mx-auto max-w-6xl px-5 py-14">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">Latest Episodes</h2>
              <Link href="/podcasts" className="text-sm font-semibold text-brand hover:underline">
                All episodes →
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {podcasts.map((ep) => (
                <div key={ep.id} className="flex flex-col rounded-xl border border-border bg-surface p-5 transition-shadow hover:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.1)]">
                  <p className="text-xs font-semibold uppercase tracking-wide text-foreground/45">{ep.category}</p>
                  <h3 className="mt-2 font-semibold leading-snug">{ep.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-foreground/60">{ep.summary}</p>
                  <div className="mt-4 flex items-center justify-between text-xs text-foreground/45">
                    <span>{ep.publishedAt ? formatDate(ep.publishedAt) : ""}</span>
                    <span>{formatDuration(ep.durationMin)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* News */}
      {news.length > 0 && (
        <section className="border-b border-border bg-surface">
          <div className="mx-auto max-w-6xl px-5 py-14">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">News &amp; Blog</h2>
              <Link href="/news" className="text-sm font-semibold text-brand hover:underline">
                Read more →
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {news.map((post) => (
                <Link
                  key={post.id}
                  href={`/news/${post.slug}`}
                  className="rounded-xl border border-border bg-background p-5 transition-colors hover:border-brand"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-foreground/45">
                    {post.category} · {post.publishedAt ? formatDate(post.publishedAt) : ""}
                  </p>
                  <h3 className="mt-2 font-semibold leading-snug">{post.title}</h3>
                  <p className="mt-2 text-sm text-foreground/60">{post.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* App promo */}
      <section>
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 py-16 text-center">
          <h2 className="text-2xl font-bold">Download Our App</h2>
          <p className="max-w-md text-sm text-foreground/60">
            Get the {SITE_SHORT_NAME} mobile app for Android and iOS to stream live radio, TV, and podcasts anywhere.
          </p>
          <StoreBadges />
        </div>
      </section>
    </div>
  );
}
