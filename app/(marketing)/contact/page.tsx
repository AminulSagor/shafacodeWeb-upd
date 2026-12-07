import type { Metadata } from 'next';
import ContactHero from '@/components/contact/contact-hero';
import ContactForm from '@/components/contact/contact-form';
import ContactSidebar from '@/components/contact/contact-sidebar';
import { getPackage } from '@/data/packages';
import { estimateToInquiry, isFeatureId, isProjectTypeId } from '@/data/pricing';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Tell ShafaCode what you want to build. Share your project idea, timeline, and budget range, and we will reply within 12 hours on business days.',
  alternates: { canonical: '/contact' },
};

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

/** Figma: Old Design > Contact Page (1:1048). */
const ContactPage = async ({ searchParams }: Props) => {
  const params = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const pkg = getPackage(one(params.package));
  // "Send this scope" from the instant estimate (home page).
  const type = one(params.type);
  const features = (one(params.features) ?? '').split(',').filter(isFeatureId);
  const scope =
    !pkg && one(params.source) === 'estimator' && isProjectTypeId(type)
      ? estimateToInquiry(type, features)
      : undefined;

  return (
    <main>
      <ContactHero />
      <section
        aria-label="Project inquiry"
        className="overflow-x-clip px-4 pb-24 sm:px-10 lg:pb-30"
      >
        <div className="mx-auto grid max-w-280 items-start gap-6 lg:grid-cols-12">
          <div data-reveal className="lg:col-span-8">
            <ContactForm
              key={pkg?.id ?? (scope ? `estimate:${type}:${features.join(',')}` : 'none')}
              initialPackage={pkg?.id}
              initialScope={scope}
            />
          </div>
          <ContactSidebar />
        </div>
      </section>
    </main>
  );
};

export default ContactPage;
