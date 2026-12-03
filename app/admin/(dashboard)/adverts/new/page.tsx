import { requireAdmin } from "@/lib/admin-guard";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import AdvertForm from "@/components/admin/AdvertForm";
import { createAdvert } from "@/lib/actions/adverts";

export default async function NewAdvertPage() {
  await requireAdmin(); // per-page check, independent of middleware and layout
  return (
    <div>
      <AdminPageHeader title="Add Advert" />
      <AdvertForm action={createAdvert} submitLabel="Create Advert" />
    </div>
  );
}
