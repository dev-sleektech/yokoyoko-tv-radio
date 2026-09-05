import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/settings";
import SocialLinks from "@/components/SocialLinks";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with YokoYoko TV & Radio.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();

  const items = [
    {
      label: "Broadcasting Location",
      value: settings.address,
      icon: <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Zm0-8a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" />,
    },
    {
      label: "Email",
      value: settings.contactEmail,
      href: `mailto:${settings.contactEmail}`,
      icon: <path d="M4 4h16v16H4V4Zm0 2 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="2" />,
    },
    {
      label: "Phone",
      value: settings.contactPhone,
      href: `tel:${settings.contactPhone}`,
      icon: (
        <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.4.55 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11 11 0 0 0 .55 3.4 1 1 0 0 1-.25 1L6.6 10.8Z" />
      ),
    },
    {
      label: "WhatsApp Support",
      value: "Chat with our support bot",
      href: `https://wa.me/${settings.whatsapp}`,
      icon: <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Z" />,
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-5 py-14">
      <h1 className="font-serif text-4xl italic sm:text-5xl">Contact Us</h1>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((item) => {
            const content = (
              <div className="h-full rounded-2xl border border-border bg-surface p-5">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-brand">
                  {item.icon}
                </svg>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-foreground/45">{item.label}</p>
                <p className="mt-1 font-medium">{item.value}</p>
              </div>
            );
            return item.href ? (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="transition-transform hover:scale-[1.02]"
              >
                {content}
              </a>
            ) : (
              <div key={item.label}>{content}</div>
            );
          })}

          <div className="col-span-full rounded-2xl border border-border bg-surface p-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-foreground/45">Follow Us</p>
            <SocialLinks youtube={settings.youtube} instagram={settings.instagram} x={settings.x} facebook={settings.facebook} />
          </div>
        </div>

        <form className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-lg font-bold">Send a Message</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <input type="text" placeholder="Your name" className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand" />
            <input type="email" placeholder="Your email" className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand" />
          </div>
          <input type="text" placeholder="Subject" className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand" />
          <textarea placeholder="Your message" rows={5} className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand" />
          <button type="button" className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90">
            Send Message
          </button>
          <p className="text-xs text-foreground/45">
            This form is a placeholder — connect it to an email service or API route to make it functional.
          </p>
        </form>
      </div>
    </div>
  );
}
