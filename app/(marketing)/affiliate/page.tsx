import type { Metadata } from 'next';
import AffiliateHero from '@/components/affiliate/affiliate-hero';
import AffiliateInfo from '@/components/affiliate/affiliate-info';

export const metadata: Metadata = {
  title: 'Partner Program',
  description:
    'Refer software, website, app, or IoT projects to ShafaCode and earn 4–6% commission when the project starts.',
  alternates: { canonical: '/affiliate' },
};

const AffiliatePage = () => {
  return (
    <main>
      <AffiliateHero />
      <AffiliateInfo />
    </main>
  );
};

export default AffiliatePage;
