import { requireAdmin } from "@/lib/admin-guard";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import ScheduleSlotForm from "@/components/admin/ScheduleSlotForm";
import { createScheduleSlot } from "@/lib/actions/schedule";

export default async function NewScheduleSlotPage() {
  await requireAdmin(); // per-page check, independent of middleware and layout
  return (
    <div>
      <AdminPageHeader title="Add Schedule Slot" />
      <ScheduleSlotForm action={createScheduleSlot} submitLabel="Create Slot" />
    </div>
  );
}
