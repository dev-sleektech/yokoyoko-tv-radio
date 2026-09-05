import AdminPageHeader from "@/components/admin/AdminPageHeader";
import AdvertForm from "@/components/admin/AdvertForm";
import { createAdvert } from "@/lib/actions/adverts";

export default function NewAdvertPage() {
  return (
    <div>
      <AdminPageHeader title="Add Advert" />
      <AdvertForm action={createAdvert} submitLabel="Create Advert" />
    </div>
  );
}
