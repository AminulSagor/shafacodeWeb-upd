import type { Metadata } from 'next';
import PageHeader from '@/components/admin/shared/page-header';
import BlogForm from '@/components/admin/blogs/blog-form';

export const metadata: Metadata = { title: 'Create post' };

export default function CreateBlogPage() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <PageHeader title="Create post" back={{ href: '/admin/blogs', label: 'All posts' }} />
      <BlogForm />
    </div>
  );
}
