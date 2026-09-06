import { getSiteSettings } from "@/lib/settings";
import { SITE_SHORT_NAME } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Advertise With Us",
  description: "Reach thousands of listeners and viewers with YokoYoko TV & Radio.",
  path: "/advertise",
});

const packages = [
  {
    name: "Starter Spot",
    price: "Contact for pricing",
    features: ["15-second radio spot", "10 airings per week", "Mentioned in one weekly show"],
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
  { title: "Engaged Local Audience", body: "Our listeners tune in daily for news, music, and community conversation." },
  { title: "Multi-Platform Reach", body: "Radio, podcast, website, and social. Your message travels across every channel we run." },
  { title: "Flexible Packages", body: "From short spots to full campaign partnerships, we tailor advertising to your budget." },
];

export default async function AdvertisePage() {
  const settings = await getSiteSettings();

  return (
    <div>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16 text-center">
          <h1 className="font-serif text-4xl italic sm:text-5xl">Advertise With {SITE_SHORT_NAME}</h1>
          <p className="mx-auto mt-4 max-w-xl text-foreground/65">
            Put your brand in front of thousands of engaged listeners and viewers every week across radio, podcast, and digital.
          </p>
          <a
            href={`mailto:${settings.advertiseEmail}?subject=Advertising Inquiry`}
            className="mt-6 inline-block rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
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
          <h2 className="mb-8 text-center text-2xl font-bold">Advertising Packages</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`rounded-2xl border p-6 ${
                  pkg.highlighted ? "border-brand bg-background shadow-[0_0_0_1px] shadow-brand/20" : "border-border bg-background"
                }`}
              >
                <h3 className="text-lg font-bold">{pkg.name}</h3>
                <p className="mt-1 text-sm text-foreground/55">{pkg.price}</p>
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
          <p className="mt-6 text-center text-xs text-foreground/45">
            Package details and pricing shown are placeholders. Update with your real rate card.
          </p>
        </div>
      </section>
    </div>
  );
}
