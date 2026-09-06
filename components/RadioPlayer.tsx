"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

export default function RadioPlayer({
  liveStreamUrl,
  compact = false,
}: {
  liveStreamUrl: string;
  compact?: boolean;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [error, setError] = useState(false);
  // iOS Safari silently ignores HTMLMediaElement.volume (only the hardware
  // buttons control it there); showing a slider that visibly does nothing is
  // worse than not showing one, so this is feature-detected, not guessed
  // from screen size.
  const [volumeSupported, setVolumeSupported] = useState(true);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const probe = audio.volume === 0.8 ? 0.79 : 0.8;
    audio.volume = probe;
    setVolumeSupported(audio.volume === probe);
    audio.volume = volume;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }

    try {
      setLoading(true);
      setError(false);
      await audio.play();
      setPlaying(true);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const onVolumeChange = (value: number) => {
    setVolume(value);
    if (audioRef.current) audioRef.current.volume = value;
  };

  return (
    <div className={`rounded-2xl border border-border bg-surface ${compact ? "p-4" : "p-6"} flex flex-col gap-4`}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-75 motion-reduce:hidden" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-live" />
          </span>
          <span className="text-xs font-semibold tracking-widest text-live">LIVE</span>
        </div>
        <span className="text-xs text-foreground/55">On Air Now</span>
      </div>

      <div>
        <h3 className={`${compact ? "text-lg" : "text-2xl"} font-bold`}>{SITE_NAME}</h3>
        <p className="font-serif text-sm italic text-foreground/55">{SITE_TAGLINE}</p>
      </div>

      <audio
        ref={audioRef}
        src={liveStreamUrl}
        preload="none"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onWaiting={() => setLoading(true)}
        onCanPlay={() => setLoading(false)}
        onError={() => setError(true)}
      />

      <div className="flex items-center gap-4">
        <motion.button
          onClick={toggle}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.15 }}
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-opacity hover:opacity-90"
          aria-label={playing ? "Pause live stream" : "Play live stream"}
        >
          {loading ? (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          ) : playing ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="5" width="4" height="14" />
              <rect x="14" y="5" width="4" height="14" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </motion.button>

        {volumeSupported ? (
          <div className="flex flex-1 items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-foreground/45">
              <path d="M11 5 6 9H2v6h4l5 4V5Z" />
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
            </svg>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(e) => onVolumeChange(Number(e.target.value))}
              className="h-1 flex-1 accent-brand"
              aria-label="Volume"
            />
          </div>
        ) : (
          <p className="flex-1 text-xs text-foreground/45">Use your device&apos;s volume buttons to adjust.</p>
        )}
      </div>

      {error && (
        <p className="text-xs text-live">Couldn&apos;t connect to the live stream. Please try again shortly.</p>
      )}
    </div>
  );
}
