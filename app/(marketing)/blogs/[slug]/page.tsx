import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, ChevronRight, Clock } from "lucide-react";
import { getBlogBySlug } from "@/actions/blogs/get-blog-by-slug";
import { getBlogs } from "@/actions/blogs/get-blogs";
import BlogCover from "@/components/blogs/blog-cover";
import BlogMarkdown from "@/components/blogs/blog-markdown";
import BlogSidebar from "@/components/blogs/blog-sidebar";
import { resolveCover } from "@/components/blogs/resolve-cover";
import {
  categoryLabel,
  formatDate,
  readMinutes,
  toSummary,
} from "@/components/blogs/blog-utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  if (!blog) return { title: "Article not found" };
  return {
    title: blog.title,
    description: blog.excerpt,
    alternates: { canonical: `/blogs/${blog.slug}` },
    openGraph: {
      type: "article",
      title: blog.title,
      description: blog.excerpt,
      publishedTime: blog.createdAt || undefined,
    },
  };
}

const BlogDetailsPage = async ({ params }: Props) => {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  if (!blog) notFound();

  const all = await getBlogs();
  const others = all.filter((p) => p.id !== blog.id && p.slug);
  const related = [
    ...others.filter((p) => p.category === blog.category),
    ...others.filter((p) => p.category !== blog.category),
  ]
    .slice(0, 3)
    .map(toSummary);

  const cover = await resolveCover(blog.coverImage);
  const date = formatDate(blog.createdAt || blog.updatedAt);
  const author = blog.authorName || "ShafaCode Team";
  const category = blog.category ? categoryLabel(blog.category) : "";

  return (
    <main>
      <header className="bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(110,170,10,0.4),transparent_70%)] px-4 pt-32 sm:px-6 sm:pt-44">
        <div className="mx-auto max-w-5xl">
          <nav aria-label="Breadcrumb" data-reveal="fade">
            <ol className="flex min-w-0 items-center gap-2 text-xs font-medium tracking-wider text-body uppercase sm:text-sm">
              <li className="shrink-0">
                <Link
                  href="/blogs"
                  className="transition-colors hover:text-brand"
                >
                  Blogs
                </Link>
              </li>
              {category && (
                <li className="flex shrink-0 items-center gap-2">
                  <ChevronRight className="size-3" aria-hidden />
                  {category}
                </li>
              )}
              <li
                aria-current="page"
                className="flex min-w-0 items-center gap-2 text-brand"
              >
                <ChevronRight
                  className="size-3 shrink-0 text-body"
                  aria-hidden
                />
                <span className="truncate">{blog.title}</span>
              </li>
            </ol>
          </nav>

          <div className="mx-auto mt-8 flex max-w-4xl flex-col items-center gap-4 text-center">
            {category && (
              <span
                data-reveal
                className="inline-flex items-center gap-2 rounded-full border border-white/5 bg-panel px-3 py-1 text-xs font-medium tracking-wider text-brand uppercase sm:text-sm"
              >
                <span className="size-2 rounded-full bg-brand motion-safe:animate-glow-pulse" />
                {category}
              </span>
            )}
            <h1
              data-reveal
              style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
              className="text-3xl leading-tight font-semibold tracking-tight text-zinc-100 text-balance sm:text-5xl sm:leading-tight"
            >
              {blog.title}
            </h1>
            <ul
              data-reveal
              style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-body sm:text-base"
            >
              <li className="flex items-center gap-2">
                <span
                  aria-hidden
                  className="grid size-8 place-items-center rounded-full border border-white/10 bg-panel text-xs font-semibold text-brand"
                >
                  {author.charAt(0).toUpperCase()}
                </span>
                {author}
              </li>
              {date && (
                <li className="flex items-center gap-2">
                  <CalendarDays className="size-4" aria-hidden />
                  <time dateTime={blog.createdAt || blog.updatedAt}>
                    {date}
                  </time>
                </li>
              )}
              <li className="flex items-center gap-2">
                <Clock className="size-4" aria-hidden />
                {readMinutes(blog.content)} min read
              </li>
            </ul>
          </div>

          <div
            data-reveal="scale"
            style={{ "--reveal-delay": "200ms" } as React.CSSProperties}
            className="relative mt-8 aspect-video overflow-hidden rounded-xl border border-white/10 bg-panel shadow-xl shadow-brand/15 sm:aspect-21/9"
          >
            <BlogCover
              src={cover}
              fallbackKey={blog.id}
              sizes="(max-width: 1024px) 100vw, 1024px"
              priority
              className="opacity-80"
            />
            <div className="absolute inset-0 bg-linear-to-t from-surface via-transparent to-transparent" />
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-280 gap-12 px-4 pt-14 pb-24 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:pt-22 lg:pb-32">
        <article className="min-w-0 lg:col-span-8 lg:pr-6">
          {blog.excerpt && !blog.content.trim() && (
            <p className="text-lg text-zinc-200">{blog.excerpt}</p>
          )}
          <BlogMarkdown>{blog.content}</BlogMarkdown>
          <Link
            href="/blogs"
            className="mt-14 inline-flex items-center gap-2 text-sm font-medium tracking-wider text-brand underline-offset-4 hover:underline"
          >
            <ChevronRight className="size-4 rotate-180" aria-hidden />
            Back to all articles
          </Link>
        </article>
        <div className="lg:col-span-4">
          <BlogSidebar related={related} />
        </div>
      </div>
    </main>
  );
};

export default BlogDetailsPage;
