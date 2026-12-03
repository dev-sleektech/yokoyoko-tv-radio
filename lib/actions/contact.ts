"use server";

import { headers } from "next/headers";
import { getSiteSettings } from "@/lib/settings";
import { resendClient, CONTACT_FROM, assertEmailSent } from "@/lib/resend";
import { clientIp, rateLimit } from "@/lib/security";

export type ContactState = { status: "success" | "error"; message: string } | undefined;

const LIMITS = { name: 100, email: 254, subject: 150, message: 5000 } as const;
// Deliberately simple: one "@", a dot in the domain, no spaces or angle brackets.
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
// Header-bound fields (subject line, sender name) must stay on one line.
const oneLine = (s: string) => s.replace(/[\r\n\t]+/g, " ");

export async function sendContactMessage(_prevState: ContactState, formData: FormData): Promise<ContactState> {
  const str = (k: string) => String(formData.get(k) ?? "").trim();
  const name = oneLine(str("name"));
  const email = str("email");
  const subject = oneLine(str("subject")) || "Website inquiry";
  const message = str("message");

  // Spam trap field: people never see it, bots fill it. Pretend it worked.
  if (str("website")) {
    return { status: "success", message: "Thanks! Your message is on its way, we'll get back to you soon." };
  }

  if (!name || !email || !message) {
    return { status: "error", message: "Please fill in your name, email, and a message." };
  }
  if (
    name.length > LIMITS.name ||
    email.length > LIMITS.email ||
    subject.length > LIMITS.subject ||
    message.length > LIMITS.message
  ) {
    return { status: "error", message: "That message is too long. Please shorten it and try again." };
  }
  if (!EMAIL_RE.test(email)) {
    return { status: "error", message: "Please enter a valid email address." };
  }

  // The form sends through the shared dev-sleektech.com mail domain, so floods
  // would hurt deliverability for other sites too: cap it per visitor.
  if (!(await rateLimit("CONTACT_LIMITER", `contact:${clientIp(await headers())}`))) {
    return { status: "error", message: "You've sent a few messages already. Please wait a minute and try again." };
  }

  const resend = resendClient();
  if (!resend) {
    return { status: "error", message: "Messaging isn't configured yet. Please email us directly instead." };
  }

  const settings = await getSiteSettings();

  try {
    const result = await resend.emails.send({
      from: CONTACT_FROM,
      to: settings.contactEmail,
      replyTo: email,
      subject: `[Contact] ${subject}`,
      // Plain text only: visitor input is never rendered as HTML in the email.
      text: `${message}\n\nFrom: ${name} <${email}>`,
    });
    assertEmailSent(result, "contact form");
  } catch (error) {
    console.error("[contact]", error);
    return { status: "error", message: "Something went wrong sending your message. Please try again shortly." };
  }

  return { status: "success", message: "Thanks! Your message is on its way, we'll get back to you soon." };
}
