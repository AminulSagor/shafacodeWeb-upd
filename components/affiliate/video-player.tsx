'use client';

import { useState } from 'react';
import { Play } from 'lucide-react';

const videos = {
  bangla: { id: '8_j7NZsCiRI', label: 'Bangla' },
  english: { id: 'ZliPBGFF7rY', label: 'English' },
} as const;
type Lang = keyof typeof videos;

/**
 * Explainer video. Nothing loads from YouTube until the visitor presses play
 * (privacy-enhanced youtube-nocookie embed), so no cookies on page load.
 */
const VideoPlayer = () => {
  const [lang, setLang] = useState<Lang>('bangla');
  const [playing, setPlaying] = useState<Lang | null>(null);
  const v = videos[lang];

  return (
    <div
      data-reveal
      className="rounded-xl border border-white/5 bg-panel/60 p-4 backdrop-blur-sm sm:p-6"
    >
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-xl font-medium leading-tight sm:text-2xl">
          See how the partner program works
        </h2>
        <div
          role="group"
          aria-label="Video language"
          className="inline-flex self-start rounded-full border border-white/15 p-1"
        >
          {(Object.keys(videos) as Lang[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={lang === key}
              onClick={() => {
                setLang(key);
                setPlaying(null);
              }}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                lang === key ? 'bg-brand text-brand-ink' : 'text-body hover:text-white'
              }`}
            >
              {videos[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-white/5 bg-surface">
        {playing === lang ? (
          <iframe
            key={v.id}
            src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1`}
            title={`ShafaCode partner program video (${v.label})`}
            className="absolute inset-0 size-full"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(lang)}
            aria-label={`Play the partner program video in ${v.label}`}
            className="group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-radial-[ellipse_at_center] from-brand/15 via-surface/60 to-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand"
          >
            <span className="relative grid size-18 place-items-center rounded-full bg-brand text-brand-ink shadow-brand-glow transition-transform duration-300 motion-safe:group-hover:scale-110 sm:size-20">
              <span
                aria-hidden
                className="absolute inset-0 -m-2 rounded-full border border-brand/30 motion-safe:animate-glow-pulse"
              />
              <Play className="ml-1 size-7 fill-current" aria-hidden />
            </span>
            <span className="relative font-heading text-base font-medium text-white sm:text-lg">
              Watch in {v.label}
            </span>
            <span className="relative text-xs text-body/70">
              Plays from YouTube (privacy-enhanced mode)
            </span>
          </button>
        )}
      </div>
    </div>
  );
};

export default VideoPlayer;
