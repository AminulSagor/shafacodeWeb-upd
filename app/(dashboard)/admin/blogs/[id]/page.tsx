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
  const sameName = (a: { name: string }) => a.name.trim().toLowerCase() === authorName.trim().toLowerCase();
  const match = !initial.authorId && authorName ? authors.find(sameName) : undefined;
  if (match) initial.authorId = match.id;
  // No match: keep the old name visible so it is clear who wrote it.
  const options = initial.authorId || !authorName ? authors : [{ id: '', name: `${authorName} (legacy, pick a team member)` }, ...authors];
  return <PostEditor key={id} id={id} initial={initial} savedAt={updatedAt} authors={options} />;
}
