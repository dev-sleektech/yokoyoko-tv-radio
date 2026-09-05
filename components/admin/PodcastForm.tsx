"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import Field, { inputClass } from "@/components/admin/Field";
import ImageUploader from "@/components/admin/ImageUploader";
import { slugify } from "@/lib/slug";
import type { FormActionState } from "@/lib/actions/news";
import type { PodcastEpisode } from "@/lib/generated/prisma/client";

function toDateTimeLocal(date?: Date | string | null) {
  if (!date) return "";
  const d = new Date(date);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
}

export default function PodcastForm({
  action,
  initial,
  submitLabel,
}: {
  action: (prevState: FormActionState, formData: FormData) => Promise<FormActionState>;
  initial?: PodcastEpisode;
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(initial));

  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <Field label="Title" htmlFor="title">
        <input
          id="title"
          name="title"
          required
          defaultValue={initial?.title}
          onChange={(e) => {
            if (!slugTouched) setSlug(slugify(e.target.value));
          }}
          className={inputClass}
        />
      </Field>

      <Field label="Slug" htmlFor="slug" hint="Used in the URL: /podcasts/your-slug">
        <input
          id="slug"
          name="slug"
          required
          value={slug}
          onChange={(e) => {
            setSlugTouched(true);
            setSlug(e.target.value);
          }}
          className={inputClass}
        />
      </Field>

      <Field label="Summary" htmlFor="summary">
        <textarea id="summary" name="summary" required rows={3} defaultValue={initial?.summary} className={inputClass} />
      </Field>

      <Field label="Category" htmlFor="category">
        <input id="category" name="category" required defaultValue={initial?.category} className={inputClass} />
      </Field>

      <Field label="Duration (minutes)" htmlFor="durationMin">
        <input
          id="durationMin"
          name="durationMin"
          type="number"
          min={0}
          defaultValue={initial?.durationMin ?? undefined}
          className={inputClass}
        />
      </Field>

      <ImageUploader name="coverImageUrl" label="Cover Image" kind="image" defaultValue={initial?.coverImageUrl} />
      <ImageUploader name="audioUrl" label="Episode Audio" kind="audio" defaultValue={initial?.audioUrl} />

      <Field label="Publish Date" htmlFor="publishedAt">
        <input
          id="publishedAt"
          name="publishedAt"
          type="datetime-local"
          defaultValue={toDateTimeLocal(initial?.publishedAt ?? new Date())}
          className={inputClass}
        />
      </Field>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="published" defaultChecked={initial?.published ?? false} className="h-4 w-4" />
        Published
      </label>

      {state?.error && <p className="text-sm text-brand">{state.error}</p>}

      <div className="flex items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {pending ? "Saving…" : submitLabel}
        </button>
        <Link href="/admin/podcasts" className="text-sm text-foreground/60 hover:text-foreground">
          Cancel
        </Link>
      </div>
    </form>
  );
}
