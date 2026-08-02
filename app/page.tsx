import Image from "next/image";
import Link from "next/link";
import RadioPlayer from "@/components/RadioPlayer";
import YouTubeLive from "@/components/YouTubeLive";
import SocialLinks from "@/components/SocialLinks";
import StoreBadges from "@/components/StoreBadges";
import { announcements, news, podcasts, schedule, site } from "@/lib/data";

const todaysSchedule = schedule[0];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section id="live" className="border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand">
              Broadcasting 24/7
            </p>
            <h1 className="sr-only">{site.name}</h1>
            <Image
              src="/mark.png"
              alt={site.name}
              width={1000}
              height={760}
              priority
              className="h-auto w-48 rounded-xl sm:w-56"
            />
            <p className="mt-4 text-lg font-extrabold uppercase tracking-wide sm:text-xl">
              {site.tagline.split(" ").map((word, i) => (
                <span
                  key={i}
                  className={i % 2 === 0 ? "text-foreground" : "text-live"}
                >
                  {word}{" "}
                </span>
              ))}
            </p>
            <p className="mt-4 max-w-md text-foreground/70">
              {site.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/podcasts"
                className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-brand hover:text-brand"
              >
                Browse Podcasts
              </Link>
              <Link
                href="/schedule"
                className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-brand hover:text-brand"
              >
                View Schedule
              </Link>
            </div>
            <div className="mt-6">
              <SocialLinks />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-foreground/50">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-live">
                  <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-2 14.5v-9l7 4.5-7 4.5Z" />
                </svg>
                Watch Live TV
              </p>
              <YouTubeLive />
            </div>
            <RadioPlayer compact />
          </div>
        </div>
      </section>

      {/* Announcements */}
      {announcements.length > 0 && (
        <section className="border-b border-border bg-surface">
          <div className="mx-auto max-w-6xl px-5 py-8">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-foreground/60">
              Announcements
            </h2>
            <ul className="grid gap-3 sm:grid-cols-3">
              {announcements.map((a, i) => (
                <li
                  key={i}
                  className="rounded-xl border border-border bg-surface-2 p-4 text-sm text-foreground/80"
                >
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Today's schedule preview */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Today&apos;s Lineup</h2>
            <Link href="/schedule" className="text-sm font-semibold text-brand hover:underline">
              Full schedule →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {todaysSchedule.slots.map((slot) => (
              <div
                key={slot.time}
                className="rounded-xl border border-border bg-surface p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                  {slot.time}
                </p>
                <p className="mt-2 font-semibold">{slot.show}</p>
                <p className="text-sm text-foreground/60">with {slot.host}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest podcasts */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Latest Episodes</h2>
            <Link href="/podcasts" className="text-sm font-semibold text-brand hover:underline">
              All episodes →
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {podcasts.slice(0, 3).map((ep) => (
              <div
                key={ep.slug}
                className="flex flex-col rounded-xl border border-border bg-surface-2 p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-2">
                  {ep.category}
                </p>
                <h3 className="mt-2 font-semibold leading-snug">{ep.title}</h3>
                <p className="mt-2 flex-1 text-sm text-foreground/60">
                  {ep.summary}
                </p>
                <div className="mt-4 flex items-center justify-between text-xs text-foreground/50">
                  <span>{ep.date}</span>
                  <span>{ep.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News */}
      <section>
        <div className="mx-auto max-w-6xl px-5 py-14">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold">News &amp; Blog</h2>
            <Link href="/news" className="text-sm font-semibold text-brand hover:underline">
              Read more →
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {news.slice(0, 2).map((post) => (
              <div
                key={post.slug}
                className="rounded-xl border border-border bg-surface p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-2">
                  {post.category} · {post.date}
                </p>
                <h3 className="mt-2 font-semibold leading-snug">{post.title}</h3>
                <p className="mt-2 text-sm text-foreground/60">{post.excerpt}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* App promo */}
      <section className="border-t border-border bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 py-14 text-center">
          <h2 className="text-2xl font-bold">Download Our App</h2>
          <p className="max-w-md text-sm text-foreground/60">
            Get the {site.shortName} mobile app for Android and iOS to stream
            live radio, TV, and podcasts anywhere.
          </p>
          <StoreBadges />
        </div>
      </section>
    </div>
  );
}
