import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";
import { formatDate, type BlogSummary } from "./blog-utils";

const BlogSidebar = ({ related }: { related: BlogSummary[] }) => (
  <aside className="flex flex-col gap-8 lg:sticky lg:top-32">
    <div
      data-reveal="right"
      className="relative overflow-hidden rounded-xl border border-brand/40 bg-panel p-6"
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-brand to-transparent"
      />
      <h2 className="text-2xl font-normal text-zinc-100">
        Need a precise estimate?
      </h2>
      <p className="mt-2 text-body">
        Let&apos;s discuss your project architecture and build a reliable
        roadmap.
      </p>
      <Link
        href="/contact"
        className="group mt-6 flex items-center justify-center gap-2 rounded border border-brand py-3 text-sm font-medium tracking-wider text-brand transition-colors duration-300 hover:bg-brand hover:text-brand-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-panel"
      >
        Free Consultation
        <ArrowRight className="size-3.5 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
      </Link>
    </div>

    {related.length > 0 && (
      <nav
        aria-labelledby="related-articles"
        data-reveal="right"
        style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
        className="rounded-xl border border-white/10 bg-panel p-6"
      >
        <h2
          id="related-articles"
          className="flex items-center gap-2 text-xl font-normal text-zinc-100"
        >
          <Newspaper className="size-4.5 text-brand" aria-hidden />
          Related Articles
        </h2>
        <ul className="mt-6 divide-y divide-white/5">
          {related.map((post) => (
            <li key={post.id} className="py-4 first:pt-0 last:pb-0">
              <Link
                href={`/blogs/${post.slug}`}
                className="group block rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <span className="line-clamp-2 font-medium text-zinc-200 transition-colors group-hover:text-brand">
                  {post.title}
                </span>
                <span className="mt-1 block text-xs text-body">
                  {formatDate(post.createdAt || post.updatedAt)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    )}
  </aside>
);

export default BlogSidebar;
