import { getSiteSettings } from "@/lib/settings";

export default async function BreakingNewsTicker() {
  const settings = await getSiteSettings();
  if (settings.breakingNewsHeadlines.length === 0) return null;

  const items = [...settings.breakingNewsHeadlines, ...settings.breakingNewsHeadlines];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center border-t border-live/40 bg-[#111114]">
      <span className="z-10 flex shrink-0 items-center gap-2 bg-live px-3 py-2 text-xs font-extrabold tracking-widest text-white sm:px-4 sm:text-sm">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white motion-reduce:animate-none" />
        BREAKING
      </span>
      <div className="group relative flex-1 overflow-hidden py-2">
        <div className="animate-marquee flex w-max gap-16 whitespace-nowrap pr-16 text-xs text-white/90 group-hover:[animation-play-state:paused] sm:text-sm">
          {items.map((headline, i) => (
            <span key={i} className="flex items-center gap-2">
              <span className="text-live">●</span>
              {headline}
            </span>
          ))}
        </div>
      </div>
      {settings.breakingNewsSource && (
        <span className="z-10 hidden shrink-0 border-l border-white/10 bg-[#111114] px-3 py-2 text-xs font-semibold text-white/50 sm:block">
          via {settings.breakingNewsSource}
        </span>
      )}
    </div>
  );
}
