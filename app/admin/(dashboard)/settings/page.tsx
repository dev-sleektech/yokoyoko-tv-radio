import { getSiteSettings } from "@/lib/settings";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import SettingsForm from "@/components/admin/SettingsForm";

export default async function SettingsAdminPage() {
  const settings = await getSiteSettings();

  return (
    <div>
      <AdminPageHeader title="Settings" description="Site-wide operational settings." />
      <SettingsForm settings={settings} />
    </div>
  );
}
