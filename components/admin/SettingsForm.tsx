import Field, { inputClass } from "@/components/admin/Field";
import { saveGeneralSettings } from "@/lib/actions/settings";
import type { SiteSettings } from "@/lib/generated/prisma/client";

export default function SettingsForm({ settings }: { settings: SiteSettings }) {
  return (
    <form action={saveGeneralSettings} className="max-w-2xl space-y-8">
      <section className="space-y-5 rounded-2xl border border-border bg-surface p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-foreground/60">Live Stream</h2>
        <Field label="Live Stream URL" htmlFor="liveStreamUrl">
          <input id="liveStreamUrl" name="liveStreamUrl" defaultValue={settings.liveStreamUrl} className={inputClass} />
        </Field>
      </section>

      <section className="space-y-5 rounded-2xl border border-border bg-surface p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-foreground/60">Breaking News Ticker</h2>
        <Field label="Source" htmlFor="breakingNewsSource">
          <input id="breakingNewsSource" name="breakingNewsSource" defaultValue={settings.breakingNewsSource} className={inputClass} />
        </Field>
        <Field label="Headlines" htmlFor="breakingNewsHeadlines" hint="One headline per line.">
          <textarea
            id="breakingNewsHeadlines"
            name="breakingNewsHeadlines"
            rows={5}
            defaultValue={settings.breakingNewsHeadlines.join("\n")}
            className={inputClass}
          />
        </Field>
      </section>

      <section className="space-y-5 rounded-2xl border border-border bg-surface p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-foreground/60">Social Links</h2>
        <Field label="YouTube URL" htmlFor="youtube">
          <input id="youtube" name="youtube" defaultValue={settings.youtube} className={inputClass} />
        </Field>
        <Field label="YouTube Channel ID" htmlFor="youtubeChannelId">
          <input id="youtubeChannelId" name="youtubeChannelId" defaultValue={settings.youtubeChannelId} className={inputClass} />
        </Field>
        <Field label="Instagram URL" htmlFor="instagram">
          <input id="instagram" name="instagram" defaultValue={settings.instagram} className={inputClass} />
        </Field>
        <Field label="X (Twitter) URL" htmlFor="x">
          <input id="x" name="x" defaultValue={settings.x} className={inputClass} />
        </Field>
        <Field label="Facebook URL" htmlFor="facebook">
          <input id="facebook" name="facebook" defaultValue={settings.facebook} className={inputClass} />
        </Field>
      </section>

      <section className="space-y-5 rounded-2xl border border-border bg-surface p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-foreground/60">Contact</h2>
        <Field label="Contact Email" htmlFor="contactEmail">
          <input id="contactEmail" name="contactEmail" defaultValue={settings.contactEmail} className={inputClass} />
        </Field>
        <Field label="Advertise Email" htmlFor="advertiseEmail">
          <input id="advertiseEmail" name="advertiseEmail" defaultValue={settings.advertiseEmail} className={inputClass} />
        </Field>
        <Field label="Donations Email" htmlFor="donationsEmail" hint="Used on the Foundation page's inquiry links.">
          <input id="donationsEmail" name="donationsEmail" defaultValue={settings.donationsEmail} className={inputClass} />
        </Field>
        <Field label="Phone" htmlFor="contactPhone">
          <input id="contactPhone" name="contactPhone" defaultValue={settings.contactPhone} className={inputClass} />
        </Field>
        <Field label="WhatsApp Number" htmlFor="whatsapp" hint="Digits only, with country code, e.g. 27674820580">
          <input id="whatsapp" name="whatsapp" defaultValue={settings.whatsapp} className={inputClass} />
        </Field>
        <Field label="Address" htmlFor="address">
          <input id="address" name="address" defaultValue={settings.address} className={inputClass} />
        </Field>
      </section>

      <section className="space-y-5 rounded-2xl border border-border bg-surface p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-foreground/60">Announcement Bar</h2>
        <Field label="Message" htmlFor="announcementText" hint="Leave blank to hide the bar.">
          <input id="announcementText" name="announcementText" defaultValue={settings.announcementText ?? ""} className={inputClass} />
        </Field>
      </section>

      <button
        type="submit"
        className="rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
      >
        Save Settings
      </button>
    </form>
  );
}
