import type { Metadata } from 'next';
import CareerHero from '@/components/careers/careers-hero';
import OpenPositions from '@/components/careers/open-positions';
import WhyWorkWithUs from '@/components/careers/why-work-with-us';

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Join ShafaCode: open positions for designers, developers, and innovators working on real products for real businesses.',
  alternates: { canonical: '/careers' },
};

const CareersPage = () => {
  return (
    <main>
      <CareerHero />
      <WhyWorkWithUs />
      <OpenPositions />
    </main>
  );
};

export default CareersPage;
