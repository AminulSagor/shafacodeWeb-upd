'use server';

import { revalidatePath } from 'next/cache';
import { db } from '@/db/firebase-admin';
import { isAdmin, UNAUTHORIZED_MESSAGE } from '@/lib/auth-server';
import { revalidateAdmin } from '@/app/(admin)/_lib/revalidate';
import { type ActionResult } from '@/components/admin/shared/form-utils';
import {
  VIDEO_STORIES_DOC,
  videoStoriesPayloadSchema,
  youtubeId,
  type VideoStory,
} from '@/data/video-stories';

/** Saves the switch and the stories, then refreshes the home page. */
export async function updateVideoStories(input: unknown): Promise<ActionResult> {
  if (!(await isAdmin())) return { success: false, error: UNAUTHORIZED_MESSAGE };

  const parsed = videoStoriesPayloadSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? 'Please check the fields.' };
  }

  const stories: VideoStory[] = parsed.data.stories.map((s) => ({
    name: s.name,
    role: s.role,
    quote: s.quote,
    youtubeId: s.video ? (youtubeId(s.video) ?? '') : '',
    cover: s.cover,
    duration: s.duration,
  }));

  try {
    await db
      .collection(VIDEO_STORIES_DOC.collection)
      .doc(VIDEO_STORIES_DOC.id)
      .set({ enabled: parsed.data.enabled, stories, updatedAt: new Date().toISOString() });
    revalidatePath('/');
    revalidateAdmin();
    return { success: true };
  } catch (error) {
    console.error('Error saving video stories:', error);
    return { success: false, error: 'Could not save. Please try again.' };
  }
}
