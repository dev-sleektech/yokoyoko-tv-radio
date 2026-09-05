import Link from "next/link";
import Field, { inputClass } from "@/components/admin/Field";
import type { FoundationCause } from "@/lib/generated/prisma/client";

export default function FoundationCauseForm({
  action,
  initial,
  submitLabel,
}: {
  action: (formData: FormData) => void;
  initial?: FoundationCause;
  submitLabel: string;
}) {
  return (
    <form action={action} className="max-w-xl space-y-5">
      <Field label="Title" htmlFor="title">
        <input id="title" name="title" required defaultValue={initial?.title} className={inputClass} />
      </Field>

      <Field label="Description" htmlFor="description">
        <textarea id="description" name="description" required rows={3} defaultValue={initial?.description} className={inputClass} />
      </Field>

      <Field label="Order" htmlFor="order" hint="Lower numbers show first.">
        <input id="order" name="order" type="number" defaultValue={initial?.order ?? 0} className={inputClass} />
      </Field>

      <div className="flex items-center gap-4 pt-2">
        <button
          type="submit"
          className="rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
        >
          {submitLabel}
        </button>
        <Link href="/admin/foundation" className="text-sm text-foreground/60 hover:text-foreground">
          Cancel
        </Link>
      </div>
    </form>
  );
}
