import { requireAdmin } from "@/lib/admin-guard";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import PodcastForm from "@/components/admin/PodcastForm";
import { createPodcastEpisode } from "@/lib/actions/podcasts";

export default async function NewPodcastEpisodePage() {
  await requireAdmin(); // per-page check, independent of middleware and layout
  return (
    <div>
      <AdminPageHeader title="Add Podcast Episode" />
      <PodcastForm action={createPodcastEpisode} submitLabel="Create Episode" />
    </div>
  );
}
