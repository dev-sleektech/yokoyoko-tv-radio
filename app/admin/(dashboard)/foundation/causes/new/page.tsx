import { requireAdmin } from "@/lib/admin-guard";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import FoundationCauseForm from "@/components/admin/FoundationCauseForm";
import { createFoundationCause } from "@/lib/actions/foundation";

export default async function NewFoundationCausePage() {
  await requireAdmin(); // per-page check, independent of middleware and layout
  return (
    <div>
      <AdminPageHeader title="Add Cause" />
      <FoundationCauseForm action={createFoundationCause} submitLabel="Create Cause" />
    </div>
  );
}
