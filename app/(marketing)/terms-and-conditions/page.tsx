import type { Metadata } from 'next';

import LegalPage from '@/components/legal/legal-page';
import { termsAndConditions } from '@/data/legal';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: termsAndConditions.description,
  alternates: { canonical: '/terms-and-conditions' },
};

export default function Page() {
  return <LegalPage doc={termsAndConditions} />;
}
