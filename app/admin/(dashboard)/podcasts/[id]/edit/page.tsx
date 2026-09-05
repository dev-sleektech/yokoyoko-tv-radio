import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import PodcastForm from "@/components/admin/PodcastForm";
import { updatePodcastEpisode } from "@/lib/actions/podcasts";

export default async function EditPodcastEpisodePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const episode = await prisma.podcastEpisode.findUnique({ where: { id } });
  if (!episode) notFound();

  return (
    <div>
      <AdminPageHeader title="Edit Podcast Episode" />
      <PodcastForm action={updatePodcastEpisode.bind(null, id)} initial={episode} submitLabel="Save Changes" />
    </div>
  );
}
