import AdminPageHeader from "@/components/admin/AdminPageHeader";
import ScheduleSlotForm from "@/components/admin/ScheduleSlotForm";
import { createScheduleSlot } from "@/lib/actions/schedule";

export default function NewScheduleSlotPage() {
  return (
    <div>
      <AdminPageHeader title="Add Schedule Slot" />
      <ScheduleSlotForm action={createScheduleSlot} submitLabel="Create Slot" />
    </div>
  );
}
