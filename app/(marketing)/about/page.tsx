import type { Metadata } from 'next';

import AboutHero from '@/components/about/about-hero';
import Culture from '@/components/about/culture';
import Philosophy from '@/components/about/philosophy';
import Story from '@/components/about/story';
import Team from '@/components/about/team';

const description =
  'ShafaCode is a transparent software team from Barishal, Bangladesh, building websites, apps, SaaS platforms, custom software and IoT solutions for growing businesses.';

export const metadata: Metadata = {
  title: 'About Us',
  description,
  alternates: { canonical: '/about' },
  openGraph: { title: 'About ShafaCode', description, url: '/about' },
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <Philosophy />
      <Story />
      <Team />
      <Culture />
    </main>
  );
}
