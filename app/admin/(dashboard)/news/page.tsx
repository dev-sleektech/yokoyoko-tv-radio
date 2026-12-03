import { requireAdmin } from "@/lib/admin-guard";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import DeleteButton from "@/components/admin/DeleteButton";
import { formatDate } from "@/lib/format";
import { deleteNewsPost } from "@/lib/actions/news";

export default async function NewsAdminPage() {
  await requireAdmin(); // per-page check, independent of middleware and layout
  const posts = await prisma.newsPost.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <AdminPageHeader
        title="News"
        description="Publish updates and station news."
        action={
          <Link
            href="/admin/news/new"
            className="rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background hover:opacity-90"
          >
            + Add Post
          </Link>
        }
      />

      {posts.length === 0 ? (
        <p className="text-sm text-foreground/60">No news posts yet.</p>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => (
            <div key={post.id} className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4">
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{post.title}</p>
                <p className="text-xs text-foreground/60">
                  {post.category} · {post.publishedAt ? formatDate(post.publishedAt) : "No date"} ·{" "}
                  {post.published ? "Published" : "Draft"}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-4">
                <Link href={`/admin/news/${post.id}/edit`} className="text-sm font-medium text-foreground/70 hover:text-foreground">
                  Edit
                </Link>
                <DeleteButton action={deleteNewsPost.bind(null, post.id)} confirmText={`Delete "${post.title}"?`} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
