import { db } from '@/db/firebase-admin';

export type AdminBadgeCounts = { unreadApplications: number; newInquiries: number };

/** Small numbers for the sidebar. Never throws: the layout must always render. */
export const getAdminBadgeCounts = async (): Promise<AdminBadgeCounts> => {
  try {
    const [unread, inquiriesTotal, inquiriesTouched] = await Promise.all([
      db.collection('apply-jobs').where('isViewed', '==', false).count().get(),
      db.collection('project-inquiries').count().get(),
      // Inquiries without a status (fresh from the contact form) count as new.
      db
        .collection('project-inquiries')
        .where('status', 'in', ['reviewing', 'contacted', 'closed'])
        .count()
        .get(),
    ]);
    return {
      unreadApplications: unread.data().count,
      newInquiries: Math.max(0, inquiriesTotal.data().count - inquiriesTouched.data().count),
    };
  } catch (error) {
    console.error('Admin badge counts failed:', error);
    return { unreadApplications: 0, newInquiries: 0 };
  }
};
