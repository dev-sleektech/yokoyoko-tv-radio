"use client";

import { useActionState } from "react";
import { sendContactMessage } from "@/lib/actions/contact";

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactMessage, undefined);

  return (
    <form action={formAction} className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-6">
      <h2 className="text-lg font-bold">Send a Message</h2>
      {/* Spam trap: hidden from people and screen readers, bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this empty
          <input name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          name="name"
          aria-label="Your name"
          maxLength={100}
          autoComplete="name"
          type="text"
          required
          placeholder="Your name"
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand"
        />
        <input
          name="email"
          aria-label="Your email"
          maxLength={254}
          autoComplete="email"
          type="email"
          required
          placeholder="Your email"
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand"
        />
      </div>
      <input
        name="subject"
        aria-label="Subject"
        maxLength={150}
        type="text"
        placeholder="Subject"
        className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand"
      />
      <textarea
        name="message"
        aria-label="Your message"
        maxLength={5000}
        placeholder="Your message"
        required
        rows={5}
        className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand"
      />
      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {pending ? "Sending…" : "Send Message"}
      </button>
      {state && (
        <p className={`text-sm ${state.status === "success" ? "text-emerald-600" : "text-brand"}`}>{state.message}</p>
      )}
    </form>
  );
}
