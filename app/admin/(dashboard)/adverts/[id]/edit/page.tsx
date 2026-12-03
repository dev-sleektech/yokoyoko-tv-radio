import { requireAdmin } from "@/lib/admin-guard";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import AdvertForm from "@/components/admin/AdvertForm";
import { updateAdvert } from "@/lib/actions/adverts";

export default async function EditAdvertPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin(); // per-page check, independent of middleware and layout
  const { id } = await params;
  const advert = await prisma.advert.findUnique({ where: { id } });
  if (!advert) notFound();

  return (
    <div>
      <AdminPageHeader title="Edit Advert" />
      <AdvertForm action={updateAdvert.bind(null, id)} initial={advert} submitLabel="Save Changes" />
    </div>
  );
}
