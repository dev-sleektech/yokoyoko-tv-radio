"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Status =
  | { state: "checking" }
  | { state: "live"; videoId: string }
  | { state: "offline" }
  | { state: "unknown" };

export default function YouTubeLive({
  youtubeChannelId,
  youtube,
  siteName,
}: {
  youtubeChannelId: string;
  youtube: string;
  siteName: string;
}) {
  const [status, setStatus] = useState<Status>(() => (youtubeChannelId ? { state: "checking" } : { state: "unknown" }));

  useEffect(() => {
    if (!youtubeChannelId) return;

    let cancelled = false;

    fetch(`/api/youtube-live?channelId=${youtubeChannelId}`)
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        if (data.live && data.videoId) {
          setStatus({ state: "live", videoId: data.videoId });
        } else {
          setStatus({ state: "offline" });
        }
      })
      .catch(() => {
        if (!cancelled) setStatus({ state: "unknown" });
      });

    return () => {
      cancelled = true;
    };
  }, [youtubeChannelId]);

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-[#111114]">
      <div className="aspect-video w-full">
        {status.state === "checking" && (
          <div className="flex h-full w-full animate-pulse items-center justify-center">
            <span className="text-xs text-white/40">Checking live status…</span>
          </div>
        )}

        {status.state === "live" && (
          <iframe
            // Privacy-enhanced embed: YouTube sets no tracking cookies on page load.
            src={`https://www.youtube-nocookie.com/embed/${status.videoId}?autoplay=1`}
            title={`${siteName}: Live on YouTube`}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        )}

        {status.state === "offline" && (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="text-white/40">
                <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-2 14.5v-9l7 4.5-7 4.5Z" />
              </svg>
            </span>
            <p className="text-sm font-semibold text-white/80">We&apos;re offline right now</p>
            <p className="max-w-xs text-xs text-white/40">
              Check the program schedule to see when we go live next, or catch up on our latest videos on YouTube.
            </p>
            <div className="mt-1 flex gap-2">
              <Link
                href="/schedule"
                className="rounded-full border border-white/15 px-4 py-1.5 text-xs font-semibold text-white/70 transition-colors hover:border-brand hover:text-brand"
              >
                View Schedule
              </Link>
              <a
                href={youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 px-4 py-1.5 text-xs font-semibold text-white/70 transition-colors hover:border-brand hover:text-brand"
              >
                Visit Channel
              </a>
            </div>
          </div>
        )}

        {status.state === "unknown" && (
          <a
            href={`${youtube}/live`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-full w-full flex-col items-center justify-center gap-3 text-center text-white/70 transition-colors hover:text-white"
          >
            <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" className="text-live">
              <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-2 14.5v-9l7 4.5-7 4.5Z" />
            </svg>
            <span className="text-sm font-semibold">Watch Live on YouTube</span>
            <span className="text-xs text-white/40">Opens in a new tab</span>
          </a>
        )}
      </div>
    </div>
  );
}
