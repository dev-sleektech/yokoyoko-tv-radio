import { requireAdmin } from "@/lib/admin-guard";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import DonationForm from "@/components/admin/DonationForm";
import { updateDonation } from "@/lib/actions/donations";

export default async function EditDonationPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin(); // per-page check, independent of middleware and layout
  const { id } = await params;
  const donation = await prisma.donation.findUnique({ where: { id } });
  if (!donation) notFound();

  return (
    <div>
      <AdminPageHeader title="Edit Donation" />
      <DonationForm action={updateDonation.bind(null, id)} initial={donation} submitLabel="Save Changes" />
    </div>
  );
}
