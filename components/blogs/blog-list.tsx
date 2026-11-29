import Link from "next/link";
import { NotebookPen } from "lucide-react";
import { getBlogs } from "@/actions/blogs/get-blogs";
import { Button } from "@/components/ui/button";
import BlogBrowser from "./blog-browser";
import { resolveCover } from "./resolve-cover";
import { toSummary } from "./blog-utils";

const BlogList = async () => {
  const posts = (await getBlogs()).filter((p) => p.slug && p.title);

  if (posts.length === 0) {
    return (
      <div className="mx-auto max-w-280 px-4 pb-32 sm:px-6">
        <div
          data-reveal
          className="flex flex-col items-center rounded-xl border border-white/10 bg-panel/60 px-6 py-20 text-center"
        >
          <span className="grid size-14 place-items-center rounded-full border border-brand/30 bg-brand/10">
            <NotebookPen
              className="size-6 text-brand motion-safe:animate-float"
              aria-hidden
            />
          </span>
          <h2 className="mt-6 text-2xl font-medium text-white">
            New articles are on the way
          </h2>
          <p className="mt-3 max-w-md text-body">
            We are writing practical guides on building digital products. In the
            meantime, tell us about your project.
          </p>
          <Button asChild variant="brand" size="xl" className="mt-8">
            <Link href="/contact">Start a Project</Link>
          </Button>
        </div>
      </div>
    );
  }

  const summaries = await Promise.all(
    posts.map(async (p) => ({
      ...toSummary(p),
      coverImage: await resolveCover(p.coverImage),
    })),
  );

  return <BlogBrowser posts={summaries} />;
};

export default BlogList;
