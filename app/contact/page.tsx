import type { Metadata } from "next";
import SocialLinks from "@/components/SocialLinks";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with YokoYoko TV & Radio.",
};

const items = [
  {
    label: "Broadcasting Location",
    value: site.contact.address,
    icon: (
      <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Zm0-8a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" />
    ),
  },
  {
    label: "Email",
    value: site.contact.email,
    href: `mailto:${site.contact.email}`,
    icon: <path d="M4 4h16v16H4V4Zm0 2 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="2" />,
  },
  {
    label: "Phone",
    value: site.contact.phone,
    href: `tel:${site.contact.phone}`,
    icon: <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.4.55 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11 11 0 0 0 .55 3.4 1 1 0 0 1-.25 1L6.6 10.8Z" />,
  },
  {
    label: "WhatsApp Support",
    value: "Chat with our support bot",
    href: `https://wa.me/${site.contact.whatsapp}`,
    icon: <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Z" />,
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-14">
      <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand">
        We&apos;d Love to Hear From You
      </p>
      <h1 className="mb-10 text-3xl font-extrabold sm:text-4xl">Contact Us</h1>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((item) => {
            const content = (
              <div className="h-full rounded-2xl border border-border bg-surface p-5">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-brand"
                >
                  {item.icon}
                </svg>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-foreground/50">
                  {item.label}
                </p>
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
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-foreground/50">
              Follow Us
            </p>
            <SocialLinks />
          </div>
        </div>

        <form className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-lg font-bold">Send a Message</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Your name"
              className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm outline-none focus:border-brand"
            />
            <input
              type="email"
              placeholder="Your email"
              className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>
          <input
            type="text"
            placeholder="Subject"
            className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm outline-none focus:border-brand"
          />
          <textarea
            placeholder="Your message"
            rows={5}
            className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm outline-none focus:border-brand"
          />
          <button
            type="button"
            className="brand-gradient-bg rounded-full px-5 py-2.5 text-sm font-semibold text-background"
          >
            Send Message
          </button>
          <p className="text-xs text-foreground/50">
            This form is a placeholder — connect it to an email service or API
            route to make it functional.
          </p>
        </form>
      </div>
    </div>
  );
}
