import * as z from 'zod';
import { imageUrlField } from '@/components/admin/shared/form-utils';
import { videoStories as placeholderStories } from './home';

/**
 * Home page "Video success stories": hidden until the admin turns it on
 * (Admin > Video Stories). Stored in Firestore at settings/video-stories.
 */
export const VIDEO_STORIES_DOC = { collection: 'settings', id: 'video-stories' } as const;
export const STORY_SLOTS = 3;

export type VideoStory = {
  name: string;
  role: string;
  quote: string;
  /** YouTube video id ('' = no video yet, the card shows "Video soon"). */
  youtubeId: string;
  /** Cover image URL in our media storage ('' = plain placeholder). */
  cover: string;
  /** Length shown on the play button, like 2:14 ('' = hidden). */
  duration: string;
};

export type VideoStoriesSettings = { enabled: boolean; stories: VideoStory[] };

const emptyStory: VideoStory = { name: '', role: '', quote: '', youtubeId: '', cover: '', duration: '' };

/** Used until the admin saves the section once: off, with the old placeholder names. */
export const defaultVideoStories: VideoStoriesSettings = {
  enabled: false,
  stories: Array.from({ length: STORY_SLOTS }, (_, i) => ({
    ...emptyStory,
    ...(placeholderStories[i] ?? {}),
  })),
};

const ID = /^[\w-]{11}$/;

/** The video id from a YouTube link (watch, youtu.be, shorts, embed) or a bare id, else null. */
export function youtubeId(input: string): string | null {
  const v = input.trim();
  if (ID.test(v)) return v;
  try {
    const url = new URL(v);
    const host = url.hostname.replace(/^(www|m|music)\./, '');
    if (host === 'youtu.be') {
      const id = url.pathname.split('/')[1] ?? '';
      return ID.test(id) ? id : null;
    }
    if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      const id =
        url.searchParams.get('v') ??
        url.pathname.match(/^\/(?:embed|shorts|live|v)\/([\w-]{11})(?:\/|$)/)?.[1] ??
        '';
      return ID.test(id) ? id : null;
    }
  } catch {
    // not a URL
  }
  return null;
}

/** Firestore data (any shape) as settings with exactly STORY_SLOTS stories. */
export function toVideoStoriesSettings(data: unknown): VideoStoriesSettings {
  if (!data || typeof data !== 'object') return defaultVideoStories;
  const d = data as Record<string, unknown>;
  const raw = Array.isArray(d.stories) ? d.stories : [];
  const str = (v: unknown) => (typeof v === 'string' ? v : '');
  return {
    enabled: d.enabled === true,
    stories: Array.from({ length: STORY_SLOTS }, (_, i) => {
      const s = (raw[i] ?? {}) as Record<string, unknown>;
      return {
        name: str(s.name),
        role: str(s.role),
        quote: str(s.quote),
        youtubeId: ID.test(str(s.youtubeId)) ? str(s.youtubeId) : '',
        cover: str(s.cover),
        duration: str(s.duration),
      };
    }),
  };
}

/** One story as the admin form edits it (the cover is handled next to the form). */
export const storyFormSchema = z
  .object({
    name: z.string().trim().max(80, 'Keep the name under 80 characters'),
    role: z.string().trim().max(120, 'Keep the role under 120 characters'),
    quote: z.string().trim().max(400, 'Keep the quote under 400 characters'),
    video: z
      .string()
      .trim()
      .max(300)
      .refine((v) => v === '' || youtubeId(v) !== null, 'Paste a YouTube link, like https://youtu.be/…'),
    duration: z
      .string()
      .trim()
      .refine((v) => v === '' || /^\d{1,2}:[0-5]\d$/.test(v), 'Use minutes:seconds, like 2:14'),
  })
  // A story without a name is skipped, so it may not hold anything else.
  .refine((s) => s.name !== '' || [s.role, s.quote, s.video, s.duration].every((v) => v === ''), {
    message: 'Add the name, or clear this story',
    path: ['name'],
  });

const needsOneStory = (v: { enabled: boolean; stories: { name: string }[] }) =>
  !v.enabled || v.stories.some((s) => s.name.trim() !== '');
const needsOneStoryError = {
  message: 'Add at least one story before showing the section',
  path: ['enabled'],
};

export const videoStoriesFormSchema = z
  .object({
    enabled: z.boolean(),
    stories: z.array(storyFormSchema).length(STORY_SLOTS),
  })
  .refine(needsOneStory, needsOneStoryError);

export type VideoStoriesFormValues = z.infer<typeof videoStoriesFormSchema>;

/** What the save action receives: the form values plus each story's cover URL. */
export const videoStoriesPayloadSchema = z
  .object({
    enabled: z.boolean(),
    stories: z
      .array(storyFormSchema.and(z.object({ cover: imageUrlField })))
      .length(STORY_SLOTS),
  })
  .refine(needsOneStory, needsOneStoryError);
