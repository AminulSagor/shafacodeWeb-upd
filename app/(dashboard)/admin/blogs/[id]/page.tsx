import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { PostEditor } from '@/components/admin/posts/post-editor';
import { getPostForEdit } from '@/lib/admin/posts';
import { listAuthors } from '@/lib/admin/team';
import { requireAdmin } from '@/lib/auth';

export const metadata: Metadata = { title: 'Edit blog post' };

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const [post, authors] = await Promise.all([getPostForEdit(id), listAuthors()]);
  if (!post) notFound();
  const { id: _id, createdAt: _c, updatedAt, publishedAtIso: _p, authorName, ...initial } = post;
  // Legacy posts embed the author's name but no id: preselect the team author with that name.
  const legacyName = authorName.trim().toLowerCase();
  const matches = !initial.authorId && legacyName ? authors.filter((a) => a.name.trim().toLowerCase() === legacyName) : [];
  if (matches.length === 1) initial.authorId = matches[0].id;
  // No match: keep the old name visible so it is clear who wrote it.
  const options = initial.authorId || !authorName ? authors : [{ id: '', name: `${authorName} (legacy, pick a team member)` }, ...authors];
  return <PostEditor key={id} id={id} initial={initial} savedAt={updatedAt} authors={options} />;
}
