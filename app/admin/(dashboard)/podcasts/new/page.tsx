import AdminPageHeader from "@/components/admin/AdminPageHeader";
import PodcastForm from "@/components/admin/PodcastForm";
import { createPodcastEpisode } from "@/lib/actions/podcasts";

export default function NewPodcastEpisodePage() {
  return (
    <div>
      <AdminPageHeader title="Add Podcast Episode" />
      <PodcastForm action={createPodcastEpisode} submitLabel="Create Episode" />
    </div>
  );
}
