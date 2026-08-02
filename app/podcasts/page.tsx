import type { Metadata } from "next";
import { podcasts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Podcast Episodes",
  description: "Catch up on past episodes from YokoYoko TV & Radio.",
};

export default function PodcastsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand">
        On-Demand
      </p>
      <h1 className="mb-10 text-3xl font-extrabold sm:text-4xl">
        Podcast Episodes
      </h1>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {podcasts.map((ep) => (
          <div
            key={ep.slug}
            className="flex flex-col rounded-2xl border border-border bg-surface p-6"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-2">
              {ep.category}
            </p>
            <h2 className="mt-2 font-semibold leading-snug">{ep.title}</h2>
            <p className="mt-2 flex-1 text-sm text-foreground/60">{ep.summary}</p>
            <div className="mt-4 flex items-center justify-between text-xs text-foreground/50">
              <span>{ep.date}</span>
              <span>{ep.duration}</span>
            </div>
            <button
              type="button"
              className="mt-4 flex items-center justify-center gap-2 rounded-full border border-border py-2 text-sm font-semibold transition-colors hover:border-brand hover:text-brand"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
              Play Episode
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
