import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, FolderOpen } from 'lucide-react';
import PortfolioCard from './showcase-card';
import type { PublicProject } from '@/actions/projects/get-project-fields';

const PortfolioSection = ({ projects }: { projects: PublicProject[] }) => {
  // Delivered work first, then the rest. Six at most, and full rows of three
  // once there are three or more, so the grid never ends on a lone card.
  const count = projects.length >= 6 ? 6 : projects.length >= 3 ? 3 : projects.length;
  const featured = [...projects]
    .sort((a, b) => Number(b.status === 'delivered') - Number(a.status === 'delivered'))
    .slice(0, count);

  return (
    <section
      id="portfolio"
      className="scroll-mt-20 bg-[linear-gradient(to_bottom,transparent,rgba(60,90,10,0.35)_80%,transparent)] px-4 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span
            data-reveal="scale"
            className="inline-flex items-center gap-2 rounded-full border border-brand/40 px-4 py-1.5 text-xs text-brand"
          >
            <FolderOpen className="h-3.5 w-3.5" />
            Featured Showcases
          </span>
          <h2 data-reveal className="mt-5 type-h2">
            Recent Work That Shows How We Think
          </h2>
          <p
            data-reveal
            style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
            className="mt-4 text-body"
          >
            Explore how we turn client problems into usable, scalable, and business-ready digital
            products.
          </p>
        </div>

        {featured.length > 0 ? (
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((project, i) => (
              <div
                key={project.id}
                data-reveal
                style={{ '--reveal-delay': `${(i % 3) * 110}ms` } as React.CSSProperties}
              >
                <PortfolioCard project={project} />
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-14 text-center text-slate-400">Our case studies are on the way.</p>
        )}

        <div className="mt-10 text-center">
          <Button asChild variant="brand" size="xl" className="group">
            <Link href="/portfolio">
              <ArrowRight className="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
              View All
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
