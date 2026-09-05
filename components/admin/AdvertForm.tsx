import Link from "next/link";
import Field, { inputClass } from "@/components/admin/Field";
import ImageUploader from "@/components/admin/ImageUploader";
import type { Advert } from "@/lib/generated/prisma/client";

const PLACEMENT_OPTIONS: { value: string; label: string }[] = [
  { value: "HOME_HERO", label: "Home — Hero" },
  { value: "HOME_SIDEBAR", label: "Home — Sidebar" },
  { value: "NEWS_INLINE", label: "News — Inline" },
  { value: "PODCASTS_INLINE", label: "Podcasts — Inline" },
  { value: "SCHEDULE_SIDEBAR", label: "Schedule — Sidebar" },
];

function toDateInput(date?: Date | string | null) {
  if (!date) return "";
  return new Date(date).toISOString().slice(0, 10);
}

export default function AdvertForm({
  action,
  initial,
  submitLabel,
}: {
  action: (formData: FormData) => void;
  initial?: Advert;
  submitLabel: string;
}) {
  return (
    <form action={action} className="max-w-xl space-y-5">
      <Field label="Advertiser" htmlFor="advertiser">
        <input
          id="advertiser"
          name="advertiser"
          required
          defaultValue={initial?.advertiser}
          className={inputClass}
        />
      </Field>

      <ImageUploader name="imageUrl" label="Creative Image" kind="image" defaultValue={initial?.imageUrl} />

      <Field label="Link URL" htmlFor="linkUrl" hint="Where the ad sends visitors when clicked.">
        <input
          id="linkUrl"
          name="linkUrl"
          type="url"
          required
          defaultValue={initial?.linkUrl}
          className={inputClass}
        />
      </Field>

      <Field label="Placement" htmlFor="placement">
        <select
          id="placement"
          name="placement"
          required
          defaultValue={initial?.placement ?? "HOME_HERO"}
          className={inputClass}
        >
          {PLACEMENT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Start Date" htmlFor="startDate">
          <input
            id="startDate"
            name="startDate"
            type="date"
            required
            defaultValue={toDateInput(initial?.startDate)}
            className={inputClass}
          />
        </Field>
        <Field label="End Date" htmlFor="endDate">
          <input
            id="endDate"
            name="endDate"
            type="date"
            required
            defaultValue={toDateInput(initial?.endDate)}
            className={inputClass}
          />
        </Field>
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="active" defaultChecked={initial?.active ?? true} className="h-4 w-4" />
        Active
      </label>

      <div className="flex items-center gap-4 pt-2">
        <button
          type="submit"
          className="rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
        >
          {submitLabel}
        </button>
        <Link href="/admin/adverts" className="text-sm text-foreground/60 hover:text-foreground">
          Cancel
        </Link>
      </div>
    </form>
  );
}
