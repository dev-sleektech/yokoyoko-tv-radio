import Link from "next/link";
import Field, { inputClass } from "@/components/admin/Field";
import { WEEKDAYS, WEEKDAY_LABELS } from "@/lib/weekday";
import type { ScheduleSlot } from "@/lib/generated/prisma/client";

export default function ScheduleSlotForm({
  action,
  initial,
  submitLabel,
}: {
  action: (formData: FormData) => void;
  initial?: ScheduleSlot;
  submitLabel: string;
}) {
  return (
    <form action={action} className="max-w-md space-y-5">
      <Field label="Day" htmlFor="day">
        <select id="day" name="day" required defaultValue={initial?.day ?? "MONDAY"} className={inputClass}>
          {WEEKDAYS.map((day) => (
            <option key={day} value={day}>
              {WEEKDAY_LABELS[day]}
            </option>
          ))}
        </select>
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Start Time" htmlFor="startTime">
          <input id="startTime" name="startTime" type="time" required defaultValue={initial?.startTime} className={inputClass} />
        </Field>
        <Field label="End Time" htmlFor="endTime">
          <input id="endTime" name="endTime" type="time" required defaultValue={initial?.endTime} className={inputClass} />
        </Field>
      </div>

      <Field label="Show" htmlFor="show">
        <input id="show" name="show" required defaultValue={initial?.show} className={inputClass} />
      </Field>

      <Field label="Host" htmlFor="host">
        <input id="host" name="host" required defaultValue={initial?.host} className={inputClass} />
      </Field>

      <Field label="Order" htmlFor="order" hint="Lower numbers show first within the day.">
        <input id="order" name="order" type="number" defaultValue={initial?.order ?? 0} className={inputClass} />
      </Field>

      <div className="flex items-center gap-4 pt-2">
        <button
          type="submit"
          className="rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
        >
          {submitLabel}
        </button>
        <Link href="/admin/schedule" className="text-sm text-foreground/60 hover:text-foreground">
          Cancel
        </Link>
      </div>
    </form>
  );
}
