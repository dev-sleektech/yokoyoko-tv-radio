import Link from "next/link";
import { notFound } from "next/navigation";
import { news } from "@/lib/data";

export function generateStaticParams() {
  return news.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(props: PageProps<"/news/[slug]">) {
  const { slug } = await props.params;
  const post = news.find((p) => p.slug === slug);
  return { title: post ? post.title : "News" };
}

export default async function NewsPostPage(props: PageProps<"/news/[slug]">) {
  const { slug } = await props.params;
  const post = news.find((p) => p.slug === slug);

  if (!post) notFound();

  return (
    <div className="mx-auto max-w-3xl px-5 py-14">
      <Link href="/news" className="text-sm font-semibold text-brand hover:underline">
        ← Back to News
      </Link>

      <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-brand-2">
        {post.category} · {post.date}
      </p>
      <h1 className="mt-2 text-3xl font-extrabold leading-tight">{post.title}</h1>
      <p className="mt-6 text-lg text-foreground/70">{post.excerpt}</p>

      <div className="mt-8 rounded-2xl border border-border bg-surface p-6 text-sm text-foreground/60">
        Full article content coming soon. This is a placeholder post generated
        during initial site setup.
      </div>
    </div>
  );
}
