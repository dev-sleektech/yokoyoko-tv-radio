const badges = [
  {
    key: "ios",
    eyebrow: "Download on the",
    label: "App Store",
    icon: (
      <path d="M16.5 1.5c.1 1.1-.3 2.2-1 3-.7.8-1.8 1.5-2.9 1.4-.1-1.1.4-2.2 1-3 .8-.9 2-1.5 2.9-1.4Zm3.9 16.2c-.4 1-.9 2-1.6 2.9-1 1.3-2 2.6-3.5 2.7-1.5 0-2-.9-3.7-.9s-2.3.9-3.7.9c-1.5.1-2.6-1.4-3.6-2.7-2-2.8-3.5-8-1.5-11.4 1-1.7 2.8-2.7 4.6-2.8 1.4 0 2.8 1 3.7 1 .9 0 2.6-1.2 4.3-1 .7 0 2.8.3 4.1 2.2-.1.1-2.5 1.4-2.4 4.2 0 3.3 3 4.5 3 4.5-.1.2-.5 1.3-1.1 2.4Z" />
    ),
  },
  {
    key: "android",
    eyebrow: "GET IT ON",
    label: "Google Play",
    icon: (
      <path d="M3.6 2.3c-.4.3-.6.8-.6 1.4v16.6c0 .6.2 1.1.6 1.4l.1.1L13 12.4v-.2L3.7 2.2l-.1.1Zm12.5 12.3-3.2-3.2v-.1l3.2-3.2 3.6 2.1c1 .6 1 1.6 0 2.2l-3.6 2.2ZM4.3 21.5l8.9-8.9 2.6 2.6-10 5.7c-.4.2-.9.2-1.3.1a1 1 0 0 1-.2-1.5Zm0-19 10 5.7-2.6 2.6-8.9-8.9c-.2-.5.1-1 .4-1.2.3-.2.8-.3 1.1-.2Z" />
    ),
  },
];

export default function StoreBadges({
  size = "md",
  align = "center",
}: {
  size?: "sm" | "md";
  align?: "start" | "center";
}) {
  const padding = size === "sm" ? "px-3.5 py-2" : "px-5 py-2.5";

  return (
    <div
      className={`flex flex-wrap items-center gap-3 ${
        align === "center" ? "justify-center" : "justify-start"
      }`}
    >
      {badges.map((badge) => (
        <span
          key={badge.key}
          aria-disabled="true"
          className={`flex cursor-not-allowed items-center gap-2.5 rounded-xl border border-black/10 bg-[#111114] ${padding} text-white/50`}
          title="Coming soon"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
            {badge.icon}
          </svg>
          <span className="text-left leading-tight">
            <span className="block text-[10px] uppercase tracking-wide">
              {badge.eyebrow}
            </span>
            <span className="block text-sm font-semibold">{badge.label}</span>
          </span>
          <span className="ml-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white/60">
            Soon
          </span>
        </span>
      ))}
    </div>
  );
}
