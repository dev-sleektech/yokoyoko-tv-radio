import type { Metadata } from "next";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Advertise With Us",
  description: "Reach thousands of listeners and viewers with YokoYoko TV & Radio.",
};

const packages = [
  {
    name: "Starter Spot",
    price: "Contact for pricing",
    features: [
      "15-second radio spot",
      "10 airings per week",
      "Mentioned in one weekly show",
    ],
  },
  {
    name: "Growth",
    price: "Contact for pricing",
    features: [
      "30-second radio spot",
      "25 airings per week",
      "Social media shoutout (2x/week)",
      "Website banner placement",
    ],
    highlighted: true,
  },
  {
    name: "Station Partner",
    price: "Contact for pricing",
    features: [
      "60-second radio spot",
      "Unlimited airings",
      "Dedicated podcast segment",
      "Homepage + newsletter feature",
      "Social media campaign",
    ],
  },
];

const reasons = [
  {
    title: "Engaged Local Audience",
    body: "Our listeners tune in daily for news, music, and community conversation.",
  },
  {
    title: "Multi-Platform Reach",
    body: "Radio, podcast, website, and social — your message travels across every channel we run.",
  },
  {
    title: "Flexible Packages",
    body: "From short spots to full campaign partnerships, we tailor advertising to your budget.",
  },
];

export default function AdvertisePage() {
  return (
    <div>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand">
            Grow With Us
          </p>
          <h1 className="text-3xl font-extrabold sm:text-4xl">
            Advertise With {site.shortName}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-foreground/70">
            Put your brand in front of thousands of engaged listeners and
            viewers every week across radio, podcast, and digital.
          </p>
          <a
            href={`mailto:${site.contact.advertiseEmail}?subject=Advertising Inquiry`}
            className="brand-gradient-bg mt-6 inline-block rounded-full px-6 py-3 text-sm font-semibold text-background"
          >
            Request Media Kit
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-6 sm:grid-cols-3">
          {reasons.map((r) => (
            <div key={r.title} className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="font-bold">{r.title}</h3>
              <p className="mt-2 text-sm text-foreground/60">{r.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="mb-8 text-center text-2xl font-bold">
            Advertising Packages
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`rounded-2xl border p-6 ${
                  pkg.highlighted
                    ? "border-brand bg-surface-2 shadow-[0_0_0_1px] shadow-brand/30"
                    : "border-border bg-surface-2"
                }`}
              >
                <h3 className="text-lg font-bold">{pkg.name}</h3>
                <p className="mt-1 text-sm text-foreground/60">{pkg.price}</p>
                <ul className="mt-4 space-y-2 text-sm text-foreground/70">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="mt-0.5 text-brand">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-foreground/50">
            Package details and pricing shown are placeholders — update with
            your real rate card.
          </p>
        </div>
      </section>
    </div>
  );
}
