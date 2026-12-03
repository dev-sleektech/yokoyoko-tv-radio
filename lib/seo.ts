import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/constants";

const DEFAULT_OG_IMAGE = "/og-image.png";

/**
 * Next's metadata merging replaces nested objects wholesale rather than deep
 * merging them, so a page that sets its own `openGraph`/`twitter` loses the
 * root layout's fallback image and card type entirely unless this re-adds
 * them. Every page calls this instead of setting those blocks by hand, so
 * that fallback is never missed again.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
}): Metadata {
  const imageUrl = image || DEFAULT_OG_IMAGE;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: path,
      type,
      ...(publishedTime && { publishedTime }),
      images: [{ url: imageUrl, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [imageUrl],
    },
  };
}

/**
 * Serialises JSON-LD for a <script> tag. JSON.stringify leaves "<" alone, so a
 * news title containing "</script><script>..." would close the tag and run
 * as code; escaping "<" as \u003c keeps it valid JSON and inert HTML.
 */
export function jsonLdHtml(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\u003c");
}
