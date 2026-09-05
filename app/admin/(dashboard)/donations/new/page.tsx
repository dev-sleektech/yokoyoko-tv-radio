import AdminPageHeader from "@/components/admin/AdminPageHeader";
import DonationForm from "@/components/admin/DonationForm";
import { createDonation } from "@/lib/actions/donations";

export default function NewDonationPage() {
  return (
    <div>
      <AdminPageHeader title="Log Donation" />
      <DonationForm action={createDonation} submitLabel="Save Donation" />
    </div>
  );
}
