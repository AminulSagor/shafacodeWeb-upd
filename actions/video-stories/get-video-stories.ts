import { db } from '@/db/firebase-admin';
import {
  defaultVideoStories,
  toVideoStoriesSettings,
  VIDEO_STORIES_DOC,
  type VideoStoriesSettings,
} from '@/data/video-stories';

/** The video stories switch and stories; off when unset or unreadable. */
export const getVideoStories = async (): Promise<VideoStoriesSettings> => {
  try {
    const snap = await db.collection(VIDEO_STORIES_DOC.collection).doc(VIDEO_STORIES_DOC.id).get();
    return snap.exists ? toVideoStoriesSettings(snap.data()) : defaultVideoStories;
  } catch (error) {
    console.error('Error fetching video stories:', error);
    return defaultVideoStories;
  }
};
