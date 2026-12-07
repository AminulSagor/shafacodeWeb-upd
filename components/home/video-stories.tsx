import Image from 'next/image';
import { Play } from 'lucide-react';
import type { VideoStory } from '@/data/video-stories';
import { VideoDialog } from './video-dialog';

const initials = (name: string) =>
  name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

function Poster({ story }: { story: VideoStory }) {
  const playable = Boolean(story.youtubeId);
  const inner = (
    <>
      {story.cover ? (
        <Image
          src={story.cover}
          alt=""
          fill
          sizes="(min-width: 1152px) 368px, (min-width: 768px) 31vw, 92vw"
          className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-103"
        />
      ) : (
        <span
          aria-hidden
          className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_30%_20%,rgba(110,150,10,0.35),transparent_65%)] font-heading text-6xl font-medium text-white/15"
        >
          {initials(story.name)}
        </span>
      )}
      <span className="absolute bottom-4 left-4 inline-flex items-center gap-2.5 rounded-full bg-brand py-2 pr-4 pl-2 text-brand-ink shadow-brand-soft transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5">
        <span className="grid size-8 place-items-center rounded-full bg-brand-ink text-brand">
          <Play className="size-3.5 translate-x-px fill-current" aria-hidden />
        </span>
        <span className="text-sm font-medium">
          {playable ? 'Play story' : 'Video soon'}
          {story.duration && ` · ${story.duration}`}
        </span>
      </span>
    </>
  );
  const frame =
    'relative block aspect-397/300 w-full overflow-hidden rounded-2xl border border-white/10 bg-panel';
  if (!playable) return <div className={frame}>{inner}</div>;
  const title = [story.name, story.role].filter(Boolean).join(', ');
  return (
    <VideoDialog title={title} youtubeId={story.youtubeId}>
      <button
        type="button"
        className={`${frame} group cursor-pointer transition-colors hover:border-brand/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60`}
        aria-label={`Play story: ${title}${story.duration ? `, ${story.duration}` : ''}`}
      >
        {inner}
      </button>
    </VideoDialog>
  );
}

/**
 * Video success stories, shown only when the admin turns them on
 * (Admin > Video Stories). Layout from the new design.
 */
const VideoStories = ({ items }: { items: VideoStory[] }) => {
  if (!items.length) return null;
  return (
    <section aria-labelledby="stories-title" className="px-4 py-16 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-5 border-t border-white/10 pt-8 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <h2 id="stories-title" data-reveal className="type-h2">
            Video <em className="text-brand">Success Stories</em>
          </h2>
          <p
            data-reveal
            style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
            className="max-w-md text-body"
          >
            See the impact of ShafaCode engineering in action, in the words of the founders we
            build with.
          </p>
        </div>
        <ul className="mt-12 grid gap-x-6 gap-y-10 md:grid-cols-3">
          {items.map((s, i) => (
            <li
              key={`${s.name}-${i}`}
              data-reveal
              style={{ '--reveal-delay': `${i * 110}ms` } as React.CSSProperties}
            >
              <figure className="flex h-full flex-col gap-5">
                <Poster story={s} />
                {s.quote && (
                  <blockquote className="text-lg leading-snug text-white">
                    <p>&ldquo;{s.quote}&rdquo;</p>
                  </blockquote>
                )}
                <figcaption className="mt-auto flex flex-col gap-0.5">
                  <span className="text-sm font-semibold text-white">{s.name}</span>
                  {s.role && <span className="text-xs text-slate-400">{s.role}</span>}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default VideoStories;
