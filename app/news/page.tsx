import type { Metadata } from "next";
import Link from "next/link";
import { news } from "@/lib/data";

export const metadata: Metadata = {
  title: "News & Blog",
  description: "Station news, updates, and stories from YokoYoko TV & Radio.",
};

export default function NewsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand">
        Stories & Updates
      </p>
      <h1 className="mb-10 text-3xl font-extrabold sm:text-4xl">
        News &amp; Blog
      </h1>

      <div className="grid gap-6 sm:grid-cols-2">
        {news.map((post) => (
          <Link
            key={post.slug}
            href={`/news/${post.slug}`}
            className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-brand"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-2">
              {post.category} · {post.date}
            </p>
            <h2 className="mt-2 text-lg font-semibold leading-snug">
              {post.title}
            </h2>
            <p className="mt-2 text-sm text-foreground/60">{post.excerpt}</p>
            <span className="mt-4 inline-block text-sm font-semibold text-brand">
              Read more →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
