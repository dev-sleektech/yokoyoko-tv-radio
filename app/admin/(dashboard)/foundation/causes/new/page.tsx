import AdminPageHeader from "@/components/admin/AdminPageHeader";
import FoundationCauseForm from "@/components/admin/FoundationCauseForm";
import { createFoundationCause } from "@/lib/actions/foundation";

export default function NewFoundationCausePage() {
  return (
    <div>
      <AdminPageHeader title="Add Cause" />
      <FoundationCauseForm action={createFoundationCause} submitLabel="Create Cause" />
    </div>
  );
}
