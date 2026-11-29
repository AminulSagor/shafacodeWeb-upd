import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import BlogCover from "./blog-cover";
import { categoryLabel, type BlogSummary } from "./blog-utils";

const Meta = ({ post, size }: { post: BlogSummary; size: "sm" | "md" }) => (
  <p
    className={
      size === "md"
        ? "flex flex-wrap items-center gap-3 text-sm font-medium tracking-wider"
        : "flex flex-wrap items-center gap-2 text-xs"
    }
  >
    {post.category && (
      <span className={size === "md" ? "uppercase text-brand" : "text-brand"}>
        {categoryLabel(post.category)}
      </span>
    )}
    <span className="text-zinc-400">
      {post.category && <span aria-hidden>&bull; </span>}
      {post.readMinutes} min read
    </span>
  </p>
);

// data-reveal sits on a wrapper: its transition rule would otherwise override
// the hover transitions on the card itself.
export const BlogCard = ({
  post,
  index,
}: {
  post: BlogSummary;
  index: number;
}) => (
  <div
    data-reveal
    style={{ "--reveal-delay": `${(index % 3) * 90}ms` } as CSSProperties}
  >
    <Link
      href={`/blogs/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-surface transition duration-300 hover:border-brand/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand motion-safe:hover:-translate-y-1"
    >
      <div className="relative h-48 overflow-hidden bg-panel">
        <BlogCover
          src={post.coverImage}
          fallbackKey={post.id}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
          className="opacity-80 mix-blend-luminosity transition duration-500 group-hover:opacity-100 motion-safe:group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-surface/80 to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <Meta post={post} size="sm" />
        <h3 className="mt-4 line-clamp-3 text-2xl leading-tight font-normal text-white transition-colors group-hover:text-brand">
          {post.title}
        </h3>
        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-body">
          {post.excerpt}
        </p>
        <span className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm font-medium tracking-wider text-zinc-300">
          Read full guide
          <ArrowUpRight className="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 group-hover:text-brand" />
        </span>
      </div>
    </Link>
  </div>
);

export const BlogFeatured = ({ post }: { post: BlogSummary }) => (
  <div data-reveal>
    <article className="group relative grid overflow-hidden rounded-xl border border-white/10 bg-surface transition-colors duration-300 hover:border-brand/40 md:grid-cols-2">
      <div className="relative h-64 overflow-hidden border-white/10 bg-panel sm:h-80 md:h-auto md:min-h-112 md:border-r">
        <BlogCover
          src={post.coverImage}
          fallbackKey={post.id}
          sizes="(max-width: 768px) 100vw, 560px"
          priority
          className="opacity-60 mix-blend-luminosity transition duration-700 group-hover:opacity-80 motion-safe:group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-surface/90 to-transparent" />
      </div>
      <div className="flex flex-col justify-center p-6 sm:p-10 lg:px-12">
        <Meta post={post} size="md" />
        <h2 className="mt-3 text-3xl leading-tight font-medium tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-tight">
          <Link
            href={`/blogs/${post.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-brand"
          >
            {post.title}
          </Link>
        </h2>
        <p className="mt-4 line-clamp-3 text-base leading-relaxed text-zinc-300">
          {post.excerpt}
        </p>
        <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium tracking-wider text-brand">
          Read Article
          <ArrowRight className="size-3.5 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  </div>
);
