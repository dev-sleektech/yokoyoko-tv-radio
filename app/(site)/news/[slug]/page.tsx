import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdPlacement } from "@/lib/generated/prisma/client";
import AdSlot from "@/components/AdSlot";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const post = await prisma.newsPost.findUnique({ where: { slug } });
  return { title: post ? post.title : "News" };
}

export default async function NewsPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = await prisma.newsPost.findUnique({ where: { slug } });

  if (!post || !post.published) notFound();

  const paragraphs = post.body.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

  return (
    <div className="mx-auto max-w-3xl px-5 py-14">
      <Link href="/news" className="text-sm font-semibold text-brand hover:underline">
        ← Back to News
      </Link>

      <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-foreground/45">
        {post.category} · {post.publishedAt ? formatDate(post.publishedAt) : ""}
      </p>
      <h1 className="mt-2 text-3xl font-extrabold leading-tight">{post.title}</h1>
      <p className="mt-6 text-lg text-foreground/65">{post.excerpt}</p>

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
