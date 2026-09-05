import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import ScheduleSlotForm from "@/components/admin/ScheduleSlotForm";
import { updateScheduleSlot } from "@/lib/actions/schedule";

export default async function EditScheduleSlotPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const slot = await prisma.scheduleSlot.findUnique({ where: { id } });
  if (!slot) notFound();

  return (
    <div>
      <AdminPageHeader title="Edit Schedule Slot" />
      <ScheduleSlotForm action={updateScheduleSlot.bind(null, id)} initial={slot} submitLabel="Save Changes" />
    </div>
  );
}
