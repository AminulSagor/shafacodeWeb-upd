import BlogHero from '@/components/blogs/blog-hero';
import BlogList from '@/components/blogs/blog-list';
import BlogListSkeleton from '@/components/blogs/blogs-skeleton';
import type { Metadata } from 'next';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Practical guides on software development, UI/UX, app development, business automation, SaaS, and digital growth from the ShafaCode team.',
  alternates: { canonical: '/blogs' },
};

const BlogsPage = () => {
  return (
    <main>
      <BlogHero />
      <Suspense fallback={<BlogListSkeleton />}>
        <BlogList />
      </Suspense>
    </main>
  );
};

export default BlogsPage;
