import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, FolderOpen } from 'lucide-react';
import PortfolioCard from './showcase-card';
import type { Project } from '@/actions/projects/get-projects';

const PortfolioSection = ({ projects }: { projects: Project[] }) => {
  // Delivered work first, then the rest; the home page shows six at most.
  const featured = [...projects]
    .sort((a, b) => Number(b.status === 'delivered') - Number(a.status === 'delivered'))
    .slice(0, 6);

  return (
    <section
      id="portfolio"
      className="scroll-mt-20 bg-[linear-gradient(to_bottom,transparent,rgba(60,90,10,0.35)_80%,transparent)] px-4 py-24"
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
          <h2 data-reveal className="mt-5 text-4xl font-medium sm:text-5xl">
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
                <PortfolioCard
                  title={project.title}
                  client={project.client}
                  href={`/portfolio/${project.id}`}
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-14 text-center text-slate-400">Our case studies are on the way.</p>
        )}

        <div className="mt-10 text-center">
          <Button asChild variant="brand" className="group h-12 px-8">
            <Link href="/portfolio">
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              View All
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
