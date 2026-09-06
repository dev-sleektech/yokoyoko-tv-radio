import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/settings";
import { FOUNDATION_NAME } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return pageMetadata({ title: FOUNDATION_NAME, description: settings.foundationMission, path: "/foundation" });
}

export default async function FoundationPage() {
  const [settings, causes] = await Promise.all([
    getSiteSettings(),
    prisma.foundationCause.findMany({ orderBy: { order: "asc" } }),
  ]);

  return (
    <div>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16 text-center">
          <h1 className="font-serif text-4xl italic sm:text-5xl">{FOUNDATION_NAME}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-foreground/65">{settings.foundationMission}</p>

          <div className="mt-8 flex flex-col items-center gap-2">
            {settings.donateEnabled && settings.donateUrl ? (
              <a
                href={settings.donateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Donate Now
              </a>
            ) : (
              <span
                aria-disabled="true"
                title="Coming soon"
                className="flex cursor-not-allowed items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground/35"
              >
                Donate Now
                <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-foreground/50">
                  Coming Soon
                </span>
              </span>
            )}
            <p className="text-xs text-foreground/45">
              Online donations are launching soon. Want to support us now?{" "}
              <a href={`mailto:${settings.donationsEmail}?subject=Foundation Inquiry`} className="font-semibold text-brand hover:underline">
                Get in touch
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {causes.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="mb-8 text-center text-2xl font-bold">Where It Goes</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {causes.map((cause) => (
              <div key={cause.id} className="rounded-2xl border border-border bg-surface p-6">
                <h3 className="font-bold">{cause.title}</h3>
                <p className="mt-2 text-sm text-foreground/60">{cause.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="border-t border-border bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 py-14 text-center">
          <h2 className="text-2xl font-bold">Partner or Volunteer With Us</h2>
          <p className="max-w-md text-sm text-foreground/60">
            Whether you represent an organization looking to partner, or you simply want to volunteer your time, we&apos;d love to hear from you.
          </p>
          <a
            href={`mailto:${settings.donationsEmail}?subject=Foundation Partnership`}
            className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-brand hover:text-brand"
          >
            Contact the Foundation
          </a>
        </div>
      </section>
    </div>
  );
}
