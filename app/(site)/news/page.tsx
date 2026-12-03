import { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { AdPlacement } from "@/lib/generated/prisma/client";
import AdSlot from "@/components/AdSlot";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
// Rebuilt at most every 10 minutes so advert flight dates (and today's
// schedule on the homepage) take effect without anyone saving in the admin.
export const revalidate = 600;

export const metadata = pageMetadata({
  title: "News & Blog",
  description: "Station news, updates, and stories from YokoYoko TV & Radio.",
  path: "/news",
});

export default async function NewsPage() {
  const posts = await prisma.newsPost.findMany({
    where: { published: true, publishedAt: { lte: new Date() } },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="font-serif text-4xl italic sm:text-5xl">News &amp; Blog</h1>

      {posts.length === 0 ? (
        <p className="mt-10 text-sm text-foreground/55">No posts published yet. Check back soon.</p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {posts.map((post, i) => (
            <Fragment key={post.id}>
              <Link
                href={`/news/${post.slug}`}
                className="overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-brand"
              >
                {post.coverImageUrl && (
                  <div className="relative aspect-video w-full bg-surface-2">
                    <Image src={post.coverImageUrl} alt="" fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                )}
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-foreground/45">
                    {post.category} · {post.publishedAt ? formatDate(post.publishedAt) : ""}
                  </p>
                  <h2 className="mt-2 text-lg font-semibold leading-snug">{post.title}</h2>
                  <p className="mt-2 text-sm text-foreground/60">{post.excerpt}</p>
                  <span className="mt-4 inline-block text-sm font-semibold text-brand">Read more →</span>
                </div>
              </Link>
              {i === 1 && <AdSlot placement={AdPlacement.NEWS_INLINE} />}
            </Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
