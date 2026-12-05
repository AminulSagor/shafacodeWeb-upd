import type { Metadata } from 'next';

import LegalPage from '@/components/legal/legal-page';
import { cookiePolicy } from '@/data/legal';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: cookiePolicy.description,
  alternates: { canonical: '/cookie-policy' },
};

export default function Page() {
  return <LegalPage doc={cookiePolicy} />;
}
