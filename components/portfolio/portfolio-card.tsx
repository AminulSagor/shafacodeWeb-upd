import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PublicProject } from "@/actions/projects/get-project-fields";
import { cn } from "@/lib/utils";
import ProjectCover from "./project-cover";

export const StatusBadge = ({
  status,
}: {
  status: PublicProject["status"];
}) => {
  const delivered = status === "delivered";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded border px-3 py-1 text-xs font-medium tracking-wider sm:text-sm",
        delivered
          ? "border-brand/30 bg-brand/20 text-brand"
          : "border-white/10 bg-panel text-body",
      )}
    >
      <span
        className={cn(
          "size-2 rounded-full",
          delivered
            ? "bg-brand motion-safe:animate-glow-pulse"
            : "border border-body",
        )}
      />
      {delivered ? "Delivered" : "Ongoing"}
    </span>
  );
};

const PortfolioCard = ({
  project,
  index,
}: {
  project: PublicProject;
  index: number;
}) => (
  // data-reveal sits on a wrapper so its transition does not override hover.
  <div
    data-reveal
    style={{ "--reveal-delay": `${(index % 2) * 100}ms` } as CSSProperties}
  >
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border-b border-brand/80 bg-radial-[120%_100%_at_90%_0%] from-brand-line/55 via-brand-deep via-60% to-surface p-4.5 pb-8 transition duration-300 hover:shadow-xl hover:shadow-brand/10 motion-safe:hover:-translate-y-1">
      <div className="relative h-56 overflow-hidden rounded-4xl bg-panel sm:h-64">
        <ProjectCover
          src={project.coverImage}
          title={project.title}
          sizes="(max-width: 768px) 100vw, 512px"
          className="opacity-60 transition duration-500 motion-safe:group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-surface/80 to-transparent" />
        {project.client && (
          <span className="absolute top-4 left-4 max-w-48 truncate rounded border border-white/10 bg-surface/80 px-3 py-1 text-xs font-medium tracking-wider text-white backdrop-blur-sm sm:text-sm">
            {project.client}
          </span>
        )}
        <span className="absolute top-4 right-4">
          <StatusBadge status={project.status} />
        </span>
      </div>

      <div className="flex flex-1 flex-col px-4 pt-4">
        <p className="text-xs font-medium tracking-wider text-brand uppercase">
          {project.category}
        </p>
        <h3 className="mt-1 text-2xl leading-tight font-bold text-white sm:text-3xl">
          <Link
            href={`/portfolio/${project.id}`}
            className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-brand"
          >
            {project.title}
          </Link>
        </h3>
        {project.summary && (
          <p className="mt-1 line-clamp-1 text-body">{project.summary}</p>
        )}
        <div className="mt-4 flex-1 border-t border-brand/30 pt-4">
          <p className="text-sm font-medium tracking-wider text-brand uppercase">
            Overview
          </p>
          <p className="mt-1 line-clamp-3 text-sm leading-5 text-zinc-200">
            {project.description}
          </p>
        </div>
        <div className="mt-6 flex items-center justify-between gap-4 pt-2">
          {project.techStack.length > 0 && (
            <ul aria-label="Tech stack" className="flex min-w-0 flex-wrap gap-1.5">
              {project.techStack.slice(0, 3).map((tech) => (
                <li
                  key={tech}
                  className="rounded border border-white/10 bg-surface/60 px-2 py-0.5 text-xs text-body"
                >
                  {tech}
                </li>
              ))}
            </ul>
          )}
          <span
            aria-hidden
            className="ml-auto inline-flex shrink-0 items-center gap-2 font-medium tracking-wider text-white transition-colors group-hover:text-brand"
          >
            View Case Study
            <ArrowRight className="size-3.5 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  </div>
);

export default PortfolioCard;
