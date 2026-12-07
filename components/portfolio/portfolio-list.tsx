"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FolderSearch } from "lucide-react";
import type { PublicProject } from "@/actions/projects/get-project-fields";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import PortfolioCard from "./portfolio-card";

const statusFilters = [
  { key: "all", label: "All Projects" },
  { key: "delivered", label: "Delivered", dot: "bg-brand" },
  {
    key: "in-progress",
    label: "Ongoing",
    dot: "border border-white/30 bg-panel",
  },
] as const;

type StatusKey = (typeof statusFilters)[number]["key"];

const chip = (on: boolean) =>
  cn(
    "inline-flex shrink-0 items-center gap-2 rounded-full border px-5 py-2 text-sm tracking-wider whitespace-nowrap transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
    on
      ? "border-brand bg-brand font-semibold text-brand-ink"
      : "border-white/10 font-medium text-zinc-200 hover:border-brand/50 hover:text-white",
  );

const PortfolioList = ({ projects }: { projects: PublicProject[] }) => {
  const [status, setStatus] = useState<StatusKey>("all");
  const [category, setCategory] = useState("all");

  // Categories that have at least one project, most used first.
  const categories = useMemo(() => {
    const count = new Map<string, number>();
    for (const p of projects)
      count.set(p.category, (count.get(p.category) ?? 0) + 1);
    return [...count.entries()].sort((a, b) => b[1] - a[1]).map(([c]) => c);
  }, [projects]);

  const visible = projects.filter(
    (p) =>
      (status === "all" || p.status === status) &&
      (category === "all" || p.category === category),
  );

  return (
    <section aria-label="Projects" className="pt-16 pb-24 lg:pt-20 lg:pb-32">
      <div className="border-y border-white/5 bg-surface/80 px-4 py-4 backdrop-blur-sm sm:px-6">
        <div className="mx-auto flex max-w-280 flex-col gap-5">
          <div
            role="group"
            aria-label="Filter projects by status"
            className="-m-1 flex justify-center-safe gap-3 overflow-x-auto p-1 [scrollbar-width:none]"
          >
            {statusFilters.map((f) => {
              const on = status === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setStatus(f.key)}
                  className={chip(on)}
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
          {categories.length > 1 && (
            <div
              role="group"
              aria-label="Filter projects by type"
              className="-m-1 flex justify-center-safe gap-3 overflow-x-auto p-1 [scrollbar-width:none]"
            >
              {["all", ...categories].map((c) => {
                const on = category === c;
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setCategory(c)}
                    className={cn(chip(on), "px-4 py-1.5 text-xs")}
                  >
                    {c === "all" ? "All types" : c}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-280 px-4 sm:px-6">
        <p className="sr-only" aria-live="polite">
          Showing {visible.length} of {projects.length} projects
        </p>
        {visible.length > 0 ? (
          <div
            key={`${status}-${category}`}
            className="grid gap-6 md:grid-cols-2"
          >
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
                : "No projects match these filters yet"}
            </h2>
            <p className="mt-3 max-w-md text-body">
              {projects.length === 0
                ? "We are preparing write-ups of our latest work. Tell us what you want to build in the meantime."
                : "Try another filter, or start a project with us."}
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
              {projects.length > 0 && (
                <Button
                  type="button"
                  variant="outline-dark"
                  size="xl"
                  onClick={() => {
                    setStatus("all");
                    setCategory("all");
                  }}
                >
                  Clear Filters
                </Button>
              )}
              <Button asChild variant="brand" size="xl">
                <Link href="/contact">Start a Project</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default PortfolioList;
