import type { Metadata } from 'next';
import Link from 'next/link';
import { FileText, ImageOff, Newspaper, Plus, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/admin/shared/page-header';
import StatCard from '@/components/admin/shared/stat-card';
import EmptyState from '@/components/admin/shared/empty-state';
import BlogList from '@/components/admin/blogs/blog-list';
import { listBlogs } from '@/app/(admin)/_lib/queries';

export const metadata: Metadata = { title: 'Blogs' };

export default async function BlogsPage() {
  const blogs = await listBlogs();
  const featured = blogs.find((b) => b.isFeatured);

  return (
    <div className="space-y-6">
      <PageHeader title="Blog management" description="Write and manage posts shown on /blogs.">
        <Button asChild>
          <Link href="/admin/blogs/create">
            <Plus aria-hidden />
            Create new post
          </Link>
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total posts" value={blogs.length} icon={FileText} />
        <StatCard
          label="Featured"
          value={featured ? 1 : 0}
          hint={featured ? featured.title : 'Newest post is shown first'}
          icon={Star}
          tone="amber"
        />
        <StatCard
          label="Without cover"
          value={blogs.filter((b) => !b.coverImage).length}
          icon={ImageOff}
          tone="slate"
        />
      </div>

      {blogs.length ? (
        <BlogList blogs={blogs} />
      ) : (
        <EmptyState
          icon={Newspaper}
          title="No posts yet"
          description="Published posts appear on the blog page right away."
          action={{ href: '/admin/blogs/create', label: 'Write your first post' }}
        />
      )}
    </div>
  );
}
