import Link from "next/link";
import { FileQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";

const BlogNotFound = () => (
  <main className="bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(110,170,10,0.4),transparent_70%)] px-4 pt-44 pb-32 text-center">
    <FileQuestion
      className="mx-auto size-10 text-brand motion-safe:animate-float"
      aria-hidden
    />
    <h1 className="mt-6 text-3xl font-semibold text-white sm:text-4xl">
      Article not found
    </h1>
    <p className="mx-auto mt-4 max-w-md text-body">
      This article may have moved or been unpublished.
    </p>
    <Button asChild variant="brand" size="xl" className="mt-8">
      <Link href="/blogs">Browse all articles</Link>
    </Button>
  </main>
);

export default BlogNotFound;
