import type { Metadata } from 'next';
import { ServiceExplorer } from '@/components/services/service-explorer';
import { ServicesCta } from '@/components/services/services-cta';
import { ServicesHero } from '@/components/services/services-hero';
import { ServicesProcess } from '@/components/services/services-process';
import { services } from '@/data/services';

const description =
  'UI/UX design, custom software, web and mobile apps, SaaS platforms, WordPress websites and IoT systems, built by ShafaCode with clarity, speed and scalable execution.';

export const metadata: Metadata = {
  title: 'Services',
  description,
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Services | ShafaCode',
    description,
    url: '/services',
  },
};

export default function ServicesPage() {
  return (
    <main>
      <ServicesHero />
      <section aria-label="Our services" className="px-4 py-20 sm:px-8 lg:px-20 lg:pb-40 lg:pt-30">
        <ServiceExplorer initialSlug={services[0].slug} mode="state" />
      </section>
      <ServicesProcess />
      <ServicesCta />
    </main>
  );
}
