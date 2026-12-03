/**
 * Admin-entered links end up in public `href`/`src` attributes, so a value
 * like `javascript:...` would run script in every visitor's browser (stored
 * XSS) if an admin session were ever stolen. Allow only http(s) URLs,
 * same-site paths ("/mark.png"), or scheme-less text such as a social handle.
 *
 * Browsers ignore tabs, newlines and leading spaces inside a scheme
 * ("java\tscript:"), so those are stripped before the scheme is read.
 */
export function safeUrl(value: string, field: string): string {
  const compact = value.replace(/[\u0000- \u007f-\u009f]/g, "");
  if (compact.startsWith("//") || compact.startsWith("/\\")) {
    throw new Error(`${field}: use a full address starting with https://`);
  }
  const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(compact)?.[1]?.toLowerCase();
  if (scheme && scheme !== "http" && scheme !== "https") {
    throw new Error(`${field}: only web addresses (https://...) are allowed`);
  }
  return value;
}
