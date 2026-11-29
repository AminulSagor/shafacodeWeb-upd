"use client";

import { useMemo, useState } from "react";
import { SearchX } from "lucide-react";
import { cn } from "@/lib/utils";
import { BlogCard, BlogFeatured } from "./blog-card";
import { categoryLabel, type BlogSummary } from "./blog-utils";

const ALL = "all";

const BlogBrowser = ({ posts }: { posts: BlogSummary[] }) => {
  const [active, setActive] = useState(ALL);

  const categories = useMemo(
    () => [...new Set(posts.map((p) => p.category).filter(Boolean))],
    [posts],
  );

  const visible =
    active === ALL ? posts : posts.filter((p) => p.category === active);
  const featured = visible.find((p) => p.isFeatured) ?? visible[0];
  const rest = visible.filter((p) => p !== featured);

  return (
    <div className="mx-auto max-w-280 px-4 pb-32 sm:px-6 lg:pb-60">
      {categories.length > 1 && (
        <div
          role="group"
          aria-label="Filter articles by topic"
          data-reveal="fade"
          className="-mx-4 flex gap-4 overflow-x-auto border-b border-white/5 px-4 pb-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {[ALL, ...categories].map((key) => {
            const on = active === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(key)}
                className={cn(
                  "shrink-0 rounded-full border px-6 py-2 text-sm font-medium tracking-wider whitespace-nowrap transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
                  on
                    ? "border-brand bg-brand/10 text-brand"
                    : "border-white/10 text-zinc-300 hover:border-brand/50 hover:text-white",
                )}
              >
                {key === ALL ? "All Topics" : categoryLabel(key)}
              </button>
            );
          })}
        </div>
      )}

      {featured ? (
        <div key={active} className="mt-16 lg:mt-30">
          <BlogFeatured post={featured} />

          {rest.length > 0 && (
            <section
              aria-labelledby="latest-insights"
              className="mt-20 lg:mt-30"
            >
              <h2
                id="latest-insights"
                data-reveal
                className="text-2xl font-medium text-white sm:text-3xl"
              >
                Latest Technical Insights
              </h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((post, i) => (
                  <BlogCard key={post.id} post={post} index={i} />
                ))}
              </div>
            </section>
          )}
        </div>
      ) : (
        <div className="mt-16 flex flex-col items-center rounded-xl border border-white/10 bg-panel/60 px-6 py-16 text-center">
          <SearchX className="size-8 text-brand" aria-hidden />
          <p className="mt-4 text-zinc-300">No articles in this topic yet.</p>
        </div>
      )}
    </div>
  );
};

export default BlogBrowser;
