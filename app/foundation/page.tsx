import type { Metadata } from "next";
import { foundation, site } from "@/lib/data";

export const metadata: Metadata = {
  title: "YokoYoko TV Foundation",
  description: foundation.mission,
};

export default function FoundationPage() {
  return (
    <div>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand">
            Giving Back
          </p>
          <h1 className="text-3xl font-extrabold sm:text-4xl">
            {foundation.name}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-foreground/70">
            {foundation.mission}
          </p>

          <div className="mt-8 flex flex-col items-center gap-2">
            {foundation.donateEnabled && foundation.donateUrl ? (
              <a
                href={foundation.donateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="brand-gradient-bg rounded-full px-6 py-3 text-sm font-semibold text-background"
              >
                Donate Now
              </a>
            ) : (
              <span
                aria-disabled="true"
                title="Coming soon"
                className="flex cursor-not-allowed items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground/40"
              >
                Donate Now
                <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-foreground/50">
                  Coming Soon
                </span>
              </span>
            )}
            <p className="text-xs text-foreground/50">
              Online donations are launching soon. Want to support us now?{" "}
              <a
                href={`mailto:${site.contact.email}?subject=Foundation Inquiry`}
                className="font-semibold text-brand hover:underline"
              >
                Get in touch
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="mb-8 text-center text-2xl font-bold">Where It Goes</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {foundation.causes.map((cause) => (
            <div
              key={cause.title}
              className="rounded-2xl border border-border bg-surface p-6"
            >
              <h3 className="font-bold">{cause.title}</h3>
              <p className="mt-2 text-sm text-foreground/60">
                {cause.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 py-14 text-center">
          <h2 className="text-2xl font-bold">Partner or Volunteer With Us</h2>
          <p className="max-w-md text-sm text-foreground/60">
            Whether you represent an organization looking to partner, or you
            simply want to volunteer your time, we&apos;d love to hear from
            you.
          </p>
          <a
            href={`mailto:${site.contact.email}?subject=Foundation Partnership`}
            className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-brand hover:text-brand"
          >
            Contact the Foundation
          </a>
        </div>
      </section>
    </div>
  );
}
