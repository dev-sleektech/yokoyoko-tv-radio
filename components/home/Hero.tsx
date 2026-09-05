"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import RadioPlayer from "@/components/RadioPlayer";
import YouTubeLive from "@/components/YouTubeLive";
import SocialLinks from "@/components/SocialLinks";
import { SITE_NAME, SITE_TAGLINE, SITE_DESCRIPTION } from "@/lib/constants";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const EASE = [0.16, 1, 0.3, 1] as const;

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export default function Hero({
  liveStreamUrl,
  youtubeChannelId,
  youtube,
  social,
  sidebarAd,
}: {
  liveStreamUrl: string;
  youtubeChannelId: string;
  youtube: string;
  social: { youtube: string; instagram: string; x: string; facebook: string };
  sidebarAd?: React.ReactNode;
}) {
  return (
    <section id="live" className="border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:items-center md:py-24">
        <motion.div variants={container} initial="hidden" animate="show">
          <h1 className="sr-only">{SITE_NAME}</h1>
          <motion.div variants={item}>
            <Image src="/mark.png" alt={SITE_NAME} width={1000} height={760} priority className="h-auto w-48 rounded-xl sm:w-56" />
          </motion.div>
          <motion.p variants={item} className="font-serif mt-5 text-2xl italic text-foreground sm:text-3xl">
            {SITE_TAGLINE.charAt(0) + SITE_TAGLINE.slice(1).toLowerCase()}
          </motion.p>
          <motion.p variants={item} className="mt-4 max-w-md text-foreground/65">
            {SITE_DESCRIPTION}
          </motion.p>
          <motion.div variants={item} className="mt-7 flex flex-wrap gap-3">
            <Link href="/podcasts" className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-brand hover:text-brand">
              Browse Podcasts
            </Link>
            <Link href="/schedule" className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-brand hover:text-brand">
              View Schedule
            </Link>
          </motion.div>
          <motion.div variants={item} className="mt-7">
            <SocialLinks {...social} />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
          className="flex flex-col gap-4"
        >
          <div>
            <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-foreground/50">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-live">
                <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-2 14.5v-9l7 4.5-7 4.5Z" />
              </svg>
              Watch Live TV
            </p>
            <YouTubeLive youtubeChannelId={youtubeChannelId} youtube={youtube} siteName={SITE_NAME} />
          </div>
          <RadioPlayer liveStreamUrl={liveStreamUrl} compact />
          {sidebarAd}
        </motion.div>
      </div>
    </section>
  );
}
