import { db } from '@/db/firebase-admin';
import { toIso } from '@/app/(admin)/_lib/queries';

export type MediaItem = { id: string; url: string; createdAt: string };

/** Media library, newest first. Throws on Firestore errors (admin only). */
export const getAllMedia = async (): Promise<MediaItem[]> => {
  const snapshot = await db.collection('media').get();
  return snapshot.docs
    .map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        url: typeof data.url === 'string' ? data.url : '',
        createdAt: toIso(data.createdAt),
      };
    })
    .filter((m) => m.url)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
};
