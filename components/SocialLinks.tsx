import type { ReactNode } from "react";

const icons: Record<string, ReactNode> = {
  youtube: (
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.5V8.5L15.8 12Z" />
  ),
  instagram: (
    <path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 2.2.27 2.9.55.7.28 1.3.68 1.9 1.28.6.6 1 1.2 1.28 1.9.28.7.5 1.7.55 2.9.06 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.2-.27 2.2-.55 2.9a5.2 5.2 0 0 1-1.28 1.9 5.2 5.2 0 0 1-1.9 1.28c-.7.28-1.7.5-2.9.55-1.3.06-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-2.2-.27-2.9-.55a5.2 5.2 0 0 1-1.9-1.28 5.2 5.2 0 0 1-1.28-1.9c-.28-.7-.5-1.7-.55-2.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.27-2.2.55-2.9.28-.7.68-1.3 1.28-1.9.6-.6 1.2-1 1.9-1.28.7-.28 1.7-.5 2.9-.55C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.14 0-3.5 0-4.75.07-.98.04-1.5.2-1.86.34-.47.18-.8.4-1.15.75-.35.35-.57.68-.75 1.15-.14.36-.3.88-.34 1.86C3.1 8.5 3.1 8.86 3.1 12s0 3.5.07 4.75c.04.98.2 1.5.34 1.86.18.47.4.8.75 1.15.35.35.68.57 1.15.75.36.14.88.3 1.86.34C8.5 20.9 8.86 20.9 12 20.9s3.5 0 4.75-.07c.98-.04 1.5-.2 1.86-.34.47-.18.8-.4 1.15-.75.35-.35.57-.68.75-1.15.14-.36.3-.88.34-1.86.07-1.25.07-1.61.07-4.75s0-3.5-.07-4.75c-.04-.98-.2-1.5-.34-1.86a3.4 3.4 0 0 0-.75-1.15 3.4 3.4 0 0 0-1.15-.75c-.36-.14-.88-.3-1.86-.34C15.5 4 15.14 4 12 4Zm0 3.4a4.6 4.6 0 1 1 0 9.2 4.6 4.6 0 0 1 0-9.2Zm0 1.8a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6Zm4.8-2.1a1.08 1.08 0 1 1 0 2.15 1.08 1.08 0 0 1 0-2.15Z" />
  ),
  x: (
    <path d="M18.9 2H22l-7.6 8.7L23.3 22h-7.2l-5.6-7.3L4 22H1l8.1-9.3L1 2h7.4l5 6.7L18.9 2Zm-1.3 18h2L7.6 4H5.5l12.1 16Z" />
  ),
  facebook: (
    <path d="M13.5 22v-8.4h2.8l.4-3.3h-3.2V8.1c0-.9.3-1.6 1.7-1.6h1.7V3.5C16.6 3.4 15.5 3.3 14.3 3.3c-2.6 0-4.4 1.6-4.4 4.5v2.5H7v3.3h2.9V22h3.6Z" />
  ),
};

export default function SocialLinks({
  youtube,
  instagram,
  x,
  facebook,
}: {
  youtube: string;
  instagram: string;
  x: string;
  facebook: string;
}) {
  const entries = [
    { key: "youtube", href: youtube, label: "YouTube" },
    { key: "instagram", href: instagram, label: "Instagram" },
    { key: "x", href: x, label: "X (Twitter)" },
    { key: "facebook", href: facebook, label: "Facebook" },
  ].filter((entry) => entry.href);

  return (
    <div className="flex items-center gap-3">
      {entries.map((entry) => (
        <a
          key={entry.key}
          href={entry.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={entry.label}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground/65 transition-colors hover:border-brand hover:text-brand"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            {icons[entry.key]}
          </svg>
        </a>
      ))}
    </div>
  );
}
