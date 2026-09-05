"use client";

import { useState } from "react";

/**
 * No backend/email API configured for this site yet, so "sending" opens the
 * visitor's own email client with the message pre-filled, addressed to the
 * station's contact email. Swap this for a real API route + email provider
 * (e.g. Resend) later if a silent, no-email-client-required submit is wanted.
 */
export default function ContactForm({ contactEmail }: { contactEmail: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const body = `${message}\n\nFrom: ${name}${email ? ` (${email})` : ""}`;
    const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent(subject || "Website inquiry")}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-6">
      <h2 className="text-lg font-bold">Send a Message</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          type="text"
          required
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand"
        />
        <input
          type="email"
          required
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand"
        />
      </div>
      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand"
      />
      <textarea
        placeholder="Your message"
        required
        rows={5}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand"
      />
      <button
        type="submit"
        className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
      >
        Send Message
      </button>
      <p className="text-xs text-foreground/45">Opens your email app with this message ready to send to {contactEmail}.</p>
    </form>
  );
}
