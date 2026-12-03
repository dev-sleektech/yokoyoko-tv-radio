import { requireAdmin } from "@/lib/admin-guard";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import DonationForm from "@/components/admin/DonationForm";
import { createDonation } from "@/lib/actions/donations";

export default async function NewDonationPage() {
  await requireAdmin(); // per-page check, independent of middleware and layout
  return (
    <div>
      <AdminPageHeader title="Log Donation" />
      <DonationForm action={createDonation} submitLabel="Save Donation" />
    </div>
  );
}
