import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PageHeader from '@/components/admin/shared/page-header';
import ConfirmDelete from '@/components/admin/shared/confirm-delete';
import BlogForm from '@/components/admin/blogs/blog-form';
import { deleteBlog } from '@/actions/blogs/delete-blog';
import { getBlog } from '@/app/(admin)/_lib/queries';

export const metadata: Metadata = { title: 'Edit post' };

export default async function EditBlogPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const blog = await getBlog(id);
  if (!blog) notFound();

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <PageHeader
        title="Edit post"
        description={blog.title}
        back={{ href: '/admin/blogs', label: 'All posts' }}
      >
        {blog.slug && (
          <Button asChild variant="outline">
            <Link href={`/blogs/${blog.slug}`} target="_blank" rel="noopener">
              <ExternalLink aria-hidden />
              View on site
            </Link>
          </Button>
        )}
        <ConfirmDelete
          noun="post"
          name={blog.title}
          onConfirm={deleteBlog.bind(null, blog.id)}
          redirectTo="/admin/blogs"
          withLabel
        />
      </PageHeader>
      <BlogForm
        id={blog.id}
        initial={{
          title: blog.title,
          slug: blog.slug,
          category: blog.category,
          excerpt: blog.excerpt,
          content: blog.content,
          author: blog.author,
          isFeatured: blog.isFeatured,
          coverImage: blog.coverImage,
        }}
      />
    </div>
  );
}
