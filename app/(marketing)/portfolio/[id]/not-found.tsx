import Link from "next/link";
import { FolderX } from "lucide-react";
import { Button } from "@/components/ui/button";

const ProjectNotFound = () => (
  <main className="bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(110,170,10,0.4),transparent_70%)] px-4 pt-44 pb-32 text-center">
    <FolderX
      className="mx-auto size-10 text-brand motion-safe:animate-float"
      aria-hidden
    />
    <h1 className="mt-6 text-3xl font-semibold text-white sm:text-4xl">
      Project not found
    </h1>
    <p className="mx-auto mt-4 max-w-md text-body">
      This case study may have moved or is not public yet.
    </p>
    <Button asChild variant="brand" size="xl" className="mt-8">
      <Link href="/portfolio">View all work</Link>
    </Button>
  </main>
);

export default ProjectNotFound;
