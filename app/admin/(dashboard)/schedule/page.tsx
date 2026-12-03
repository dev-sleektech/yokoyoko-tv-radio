import { requireAdmin } from "@/lib/admin-guard";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import AdminPageHeader from "@/components/admin/AdminPageHeader";
import DeleteButton from "@/components/admin/DeleteButton";
import { WEEKDAYS, WEEKDAY_LABELS } from "@/lib/weekday";
import { deleteScheduleSlot } from "@/lib/actions/schedule";

export default async function ScheduleAdminPage() {
  await requireAdmin(); // per-page check, independent of middleware and layout
  const slots = await prisma.scheduleSlot.findMany({ orderBy: [{ day: "asc" }, { order: "asc" }] });
  const byDay = Object.groupBy(slots, (slot) => slot.day);

  return (
    <div>
      <AdminPageHeader
        title="Schedule"
        description="The weekly show grid."
        action={
          <Link
            href="/admin/schedule/new"
            className="rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background hover:opacity-90"
          >
            + Add Slot
          </Link>
        }
      />

      <div className="space-y-8">
        {WEEKDAYS.map((day) => {
          const daySlots = byDay[day] ?? [];
          return (
            <div key={day}>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground/60">
                {WEEKDAY_LABELS[day]}
              </h2>
              {daySlots.length === 0 ? (
                <p className="text-sm text-foreground/40">No slots.</p>
              ) : (
                <div className="space-y-2">
                  {daySlots.map((slot) => (
                    <div key={slot.id} className="flex items-center gap-4 rounded-xl border border-border bg-surface p-3">
                      <span className="w-32 shrink-0 text-sm text-foreground/60">
                        {slot.startTime} – {slot.endTime}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{slot.show}</p>
                        <p className="text-xs text-foreground/50">{slot.host}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-4">
                        <Link href={`/admin/schedule/${slot.id}/edit`} className="text-sm font-medium text-foreground/70 hover:text-foreground">
                          Edit
                        </Link>
                        <DeleteButton action={deleteScheduleSlot.bind(null, slot.id)} confirmText={`Delete "${slot.show}"?`} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
