import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdPlacement } from "@/lib/generated/prisma/client";
import AdSlot from "@/components/AdSlot";
import { formatDate } from "@/lib/format";
import { pageMetadata, jsonLdHtml } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const post = await prisma.newsPost.findUnique({ where: { slug } });
  if (!post) return { title: "News" };
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/news/${post.slug}`,
    image: post.coverImageUrl ?? undefined,
    type: "article",
    publishedTime: post.publishedAt?.toISOString(),
  });
}

export default async function NewsPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = await prisma.newsPost.findUnique({ where: { slug } });

  if (!post || !post.published) notFound();

  const paragraphs = post.body.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt?.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    ...(post.coverImageUrl && { image: [post.coverImageUrl] }),
    mainEntityOfPage: `${SITE_URL}/news/${post.slug}`,
  };

  return (
    <div className="mx-auto max-w-3xl px-5 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />
      <Link href="/news" className="text-sm font-semibold text-brand hover:underline">
        ← Back to News
      </Link>

      <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-foreground/45">
        {post.category} · {post.publishedAt ? formatDate(post.publishedAt) : ""}
      </p>
      <h1 className="mt-2 text-3xl font-extrabold leading-tight">{post.title}</h1>
      <p className="mt-6 text-lg text-foreground/65">{post.excerpt}</p>

      {post.coverImageUrl && (
        <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-2xl bg-surface-2">
          <Image src={post.coverImageUrl} alt="" fill sizes="768px" className="object-cover" priority />
        </div>
      )}

      <div className="mt-8 space-y-4 text-foreground/80">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div className="mt-10">
        <AdSlot placement={AdPlacement.NEWS_INLINE} />
      </div>
    </div>
  );
}
