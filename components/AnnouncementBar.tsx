import { getSiteSettings } from "@/lib/settings";
import AnnouncementBarClient from "@/components/AnnouncementBarClient";

export default async function AnnouncementBar() {
  const settings = await getSiteSettings();
  if (!settings.announcementText) return null;

  return <AnnouncementBarClient text={settings.announcementText} />;
}
