import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { ServiceExplorer } from '@/components/services/service-explorer';
import { ServicesCta } from '@/components/services/services-cta';
import { getService, serviceHref, services } from '@/data/services';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  const url = serviceHref(service.slug);
  return {
    title: service.title,
    description: service.detail.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${service.title} | ShafaCode`,
      description: service.detail.description,
      url,
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <main>
      <section className="relative overflow-hidden px-4 pb-20 pt-36 sm:px-8 lg:px-20 lg:pb-30 lg:pt-44">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-100 bg-[radial-gradient(ellipse_70%_70%_at_50%_0%,rgba(175,244,12,0.18),transparent)]"
        />
        <div className="relative mx-auto mb-10 max-w-280">
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 rounded-sm text-sm font-medium tracking-wider text-body transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/70"
          >
            <ArrowLeft
              aria-hidden
              className="size-4 transition-transform duration-300 motion-safe:group-hover:-translate-x-1"
            />
            All services
          </Link>
        </div>
        <div className="relative">
          <ServiceExplorer initialSlug={service.slug} mode="link" />
        </div>
      </section>
      <ServicesCta />
    </main>
  );
}
