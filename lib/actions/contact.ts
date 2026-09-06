"use server";

import { getSiteSettings } from "@/lib/settings";
import { resendClient, CONTACT_FROM, assertEmailSent } from "@/lib/resend";

export type ContactState = { status: "success" | "error"; message: string } | undefined;

export async function sendContactMessage(_prevState: ContactState, formData: FormData): Promise<ContactState> {
  const str = (k: string) => String(formData.get(k) ?? "").trim();
  const name = str("name");
  const email = str("email");
  const subject = str("subject") || "Website inquiry";
  const message = str("message");

  if (!name || !email || !message) {
    return { status: "error", message: "Please fill in your name, email, and a message." };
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
      text: `${message}\n\nFrom: ${name} <${email}>`,
    });
    assertEmailSent(result, "contact form");
  } catch (error) {
    console.error("[contact]", error);
    return { status: "error", message: "Something went wrong sending your message. Please try again shortly." };
  }

  return { status: "success", message: "Thanks! Your message is on its way, we'll get back to you soon." };
}
