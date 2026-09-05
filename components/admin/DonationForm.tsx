import Link from "next/link";
import Field, { inputClass } from "@/components/admin/Field";
import type { Donation } from "@/lib/generated/prisma/client";

function toDateTimeLocal(date?: Date | string | null) {
  const d = date ? new Date(date) : new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
}

export default function DonationForm({
  action,
  initial,
  submitLabel,
}: {
  action: (formData: FormData) => void;
  initial?: Donation;
  submitLabel: string;
}) {
  return (
    <form action={action} className="max-w-xl space-y-5">
      <Field label="Donor Name" htmlFor="donorName" hint="Leave blank to record as Anonymous.">
        <input id="donorName" name="donorName" defaultValue={initial?.donorName} className={inputClass} />
      </Field>

      <Field label="Amount (USD)" htmlFor="amount">
        <input
          id="amount"
          name="amount"
          type="number"
          min={0}
          step="0.01"
          required
          defaultValue={initial ? (initial.amountCents / 100).toFixed(2) : undefined}
          className={inputClass}
        />
      </Field>

      <Field label="Date" htmlFor="donatedAt">
        <input
          id="donatedAt"
          name="donatedAt"
          type="datetime-local"
          required
          defaultValue={toDateTimeLocal(initial?.donatedAt)}
          className={inputClass}
        />
      </Field>

      <Field label="Location" htmlFor="location" hint="Where the donation came from, e.g. Cape Town, South Africa.">
        <input id="location" name="location" defaultValue={initial?.location ?? ""} className={inputClass} />
      </Field>

      <Field label="Email" htmlFor="email">
        <input id="email" name="email" type="email" defaultValue={initial?.email ?? ""} className={inputClass} />
      </Field>

      <Field label="Note" htmlFor="note">
        <textarea id="note" name="note" rows={3} defaultValue={initial?.note ?? ""} className={inputClass} />
      </Field>

      <div className="flex items-center gap-4 pt-2">
        <button
          type="submit"
          className="rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
        >
          {submitLabel}
        </button>
        <Link href="/admin/donations" className="text-sm text-foreground/60 hover:text-foreground">
          Cancel
        </Link>
      </div>
    </form>
  );
}
