"use client";

import { useState } from "react";
import Link from "next/link";
import { FolderSearch } from "lucide-react";
import type { PublicProject } from "@/actions/projects/get-project-fields";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import PortfolioCard from "./portfolio-card";

const filters = [
  { key: "all", label: "All Projects" },
  { key: "delivered", label: "Delivered", dot: "bg-brand" },
  {
    key: "in-progress",
    label: "Ongoing",
    dot: "border border-white/30 bg-panel",
  },
] as const;

type FilterKey = (typeof filters)[number]["key"];

const PortfolioList = ({ projects }: { projects: PublicProject[] }) => {
  const [active, setActive] = useState<FilterKey>("all");
  const visible = projects.filter(
    (p) => active === "all" || p.status === active,
  );

  return (
    <section aria-label="Projects" className="pt-16 pb-32 lg:pt-20 lg:pb-40">
      <div className="border-y border-white/5 bg-surface/80 px-4 py-4 backdrop-blur-sm sm:px-6">
        <div
          role="group"
          aria-label="Filter projects by status"
          className="mx-auto flex max-w-280 gap-4 overflow-x-auto [scrollbar-width:none]"
        >
          {filters.map((f) => {
            const on = active === f.key;
            return (
              <button
                key={f.key}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(f.key)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-2 rounded-full border px-6 py-2 text-sm tracking-wider whitespace-nowrap transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
                  on
                    ? "border-brand bg-brand font-semibold text-brand-ink"
                    : "border-white/10 font-medium text-zinc-200 hover:border-brand/50 hover:text-white",
                )}
              >
                {"dot" in f && !on && (
                  <span
                    aria-hidden
                    className={cn("size-2 rounded-full", f.dot)}
                  />
                )}
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-280 px-4 sm:px-6">
        {visible.length > 0 ? (
          <div key={active} className="grid gap-6 md:grid-cols-2">
            {visible.map((p, i) => (
              <PortfolioCard key={p.id} project={p} index={i} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center rounded-xl border border-white/10 bg-panel/60 px-6 py-20 text-center">
            <FolderSearch
              className="size-8 text-brand motion-safe:animate-float"
              aria-hidden
            />
            <h2 className="mt-5 text-2xl font-medium text-white">
              {projects.length === 0
                ? "Case studies are on the way"
                : "No projects in this category yet"}
            </h2>
            <p className="mt-3 max-w-md text-body">
              {projects.length === 0
                ? "We are preparing write-ups of our latest work. Tell us what you want to build in the meantime."
                : "Try another filter, or start a project with us."}
            </p>
            <Button asChild variant="brand" size="xl" className="mt-8">
              <Link href="/contact">Start a Project</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default PortfolioList;
