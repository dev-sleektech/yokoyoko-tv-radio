import { Resend } from "resend";

const globalForResend = globalThis as unknown as { resend?: Resend };

export function resendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  return globalForResend.resend ?? (globalForResend.resend = new Resend(apiKey));
}

// yokoyoko.tv isn't a verified sending domain on the shared Resend account
// (it's plan-capped at 3 domains, already used by dev-sleektech.com,
// heidizstores.com, sleekhomesltd.com), so contact-form mail goes out from
// a dev-sleektech.com address for now, reply-to set to the visitor. Swap
// this for a real @yokoyoko.tv address if that domain gets verified later.
export const CONTACT_FROM = "YokoYoko Website <noreply@dev-sleektech.com>";

/**
 * The Resend SDK does not throw on API-level failures (bad key, unverified
 * domain, bad recipient, etc.). It resolves normally with { data, error }.
 * Callers must check this or a broken key silently drops every email.
 */
export function assertEmailSent(result: { error: { message?: string } | null }, context: string) {
  if (result.error) {
    throw new Error(`[email] ${context} failed: ${result.error.message ?? JSON.stringify(result.error)}`);
  }
}
