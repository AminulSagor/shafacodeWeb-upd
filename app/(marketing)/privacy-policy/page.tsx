import type { Metadata } from 'next';

import LegalPage from '@/components/legal/legal-page';
import { privacyPolicy } from '@/data/legal';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: privacyPolicy.description,
  alternates: { canonical: '/privacy-policy' },
};

export default function Page() {
  return <LegalPage doc={privacyPolicy} />;
}
