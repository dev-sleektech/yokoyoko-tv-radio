import { breakingNews } from "@/lib/data";

export default function BreakingNewsTicker() {
  if (breakingNews.headlines.length === 0) return null;

  const items = [...breakingNews.headlines, ...breakingNews.headlines];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center border-t border-live/40 bg-black">
      <span className="z-10 flex shrink-0 items-center gap-2 bg-live px-3 py-2 text-xs font-extrabold tracking-widest text-white sm:px-4 sm:text-sm">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
        BREAKING
      </span>
      <div className="group relative flex-1 overflow-hidden py-2">
        <div className="animate-marquee group-hover:[animation-play-state:paused] flex w-max gap-16 whitespace-nowrap pr-16 text-xs text-white/90 sm:text-sm">
          {items.map((headline, i) => (
            <span key={i} className="flex items-center gap-2">
              <span className="text-live">●</span>
              {headline}
            </span>
          ))}
        </div>
      </div>
      <span className="z-10 hidden shrink-0 border-l border-white/10 bg-black px-3 py-2 text-xs font-semibold text-white/50 sm:block">
        via {breakingNews.source}
      </span>
    </div>
  );
}
