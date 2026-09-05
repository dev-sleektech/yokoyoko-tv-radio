import Field, { inputClass } from "@/components/admin/Field";
import { saveFoundationSettings } from "@/lib/actions/foundation";
import type { SiteSettings } from "@/lib/generated/prisma/client";

export default function FoundationSettingsForm({ settings }: { settings: SiteSettings }) {
  return (
    <form action={saveFoundationSettings} className="max-w-2xl space-y-5 rounded-2xl border border-border bg-surface p-5">
      <Field label="Tagline" htmlFor="foundationTagline">
        <input
          id="foundationTagline"
          name="foundationTagline"
          defaultValue={settings.foundationTagline}
          className={inputClass}
        />
      </Field>

      <Field label="Mission" htmlFor="foundationMission">
        <textarea
          id="foundationMission"
          name="foundationMission"
          rows={5}
          defaultValue={settings.foundationMission}
          className={inputClass}
        />
      </Field>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="donateEnabled" defaultChecked={settings.donateEnabled} className="h-4 w-4" />
        Donate button enabled
      </label>

      <Field label="Donate URL" htmlFor="donateUrl" hint="Your PayFast/PayPal donation link.">
        <input id="donateUrl" name="donateUrl" type="url" defaultValue={settings.donateUrl ?? ""} className={inputClass} />
      </Field>

      <button
        type="submit"
        className="rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
      >
        Save Settings
      </button>
    </form>
  );
}
