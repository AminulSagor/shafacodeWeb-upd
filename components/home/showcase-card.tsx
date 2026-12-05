import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { PublicProject } from '@/actions/projects/get-project-fields';
import ProjectCover from '@/components/portfolio/project-cover';

const PortfolioCard = ({ project }: { project: PublicProject }) => {
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-brand/30 bg-gradient-to-b from-[#8cb82e] to-[#2b3a10] p-4 transition-[translate,box-shadow] duration-300 hover:shadow-brand-soft motion-safe:hover:-translate-y-1.5">
      <div className="relative aspect-16/10 overflow-hidden rounded-2xl bg-panel">
        <ProjectCover
          src={project.coverImage}
          title={project.title}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
          className="transition-transform duration-500 motion-safe:group-hover:scale-105"
        />
      </div>
      <div className="mt-5 flex-1 px-1">
        <p className="text-2xs tracking-wider text-brand uppercase">{project.category}</p>
        <h3 className="mt-1 line-clamp-2 text-base font-medium" title={project.title}>
          {project.title}
        </h3>
        {project.client && (
          <p className="mt-1 truncate text-xs font-medium text-white/85">{project.client}</p>
        )}
      </div>
      <Link
        href={`/portfolio/${project.id}`}
        className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-black/10 py-3 font-heading text-sm font-medium transition-colors duration-300 group-hover:border-white/40 group-hover:bg-white/15 hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-brand"
      >
        View Case Study
        <span className="sr-only">: {project.title}</span>
        <ArrowRight className="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
      </Link>
    </article>
  );
};

export default PortfolioCard;
