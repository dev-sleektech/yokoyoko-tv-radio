import { requireAdmin } from "@/lib/admin-guard";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import DeleteButton from "@/components/admin/DeleteButton";
import { formatDate, formatDuration } from "@/lib/format";
import { deletePodcastEpisode } from "@/lib/actions/podcasts";

export default async function PodcastsAdminPage() {
  await requireAdmin(); // per-page check, independent of middleware and layout
  const episodes = await prisma.podcastEpisode.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <AdminPageHeader
        title="Podcasts"
        description="Publish episodes with audio and cover art."
        action={
          <Link
            href="/admin/podcasts/new"
            className="rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background hover:opacity-90"
          >
            + Add Episode
          </Link>
        }
      />

      {episodes.length === 0 ? (
        <p className="text-sm text-foreground/60">No episodes yet.</p>
      ) : (
        <div className="space-y-3">
          {episodes.map((ep) => (
            <div key={ep.id} className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4">
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{ep.title}</p>
                <p className="text-xs text-foreground/60">
                  {ep.category}
                  {formatDuration(ep.durationMin) ? ` · ${formatDuration(ep.durationMin)}` : ""} ·{" "}
                  {ep.publishedAt ? formatDate(ep.publishedAt) : "No date"} · {ep.published ? "Published" : "Draft"}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-4">
                <Link href={`/admin/podcasts/${ep.id}/edit`} className="text-sm font-medium text-foreground/70 hover:text-foreground">
                  Edit
                </Link>
                <DeleteButton action={deletePodcastEpisode.bind(null, ep.id)} confirmText={`Delete "${ep.title}"?`} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
