import type { Metadata } from 'next';
import ContactHero from '@/components/contact/contact-hero';
import ContactForm from '@/components/contact/contact-form';
import ContactSidebar from '@/components/contact/contact-sidebar';
import { getPackage } from '@/data/packages';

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
  const { package: packageParam } = await searchParams;
  const pkg = getPackage(Array.isArray(packageParam) ? packageParam[0] : packageParam);

  return (
    <main>
      <ContactHero />
      <section
        aria-label="Project inquiry"
        className="overflow-x-clip px-4 pb-24 sm:px-10 lg:pb-30"
      >
        <div className="mx-auto grid max-w-280 items-start gap-6 lg:grid-cols-12">
          <div data-reveal className="lg:col-span-8">
            <ContactForm key={pkg?.id ?? 'none'} initialPackage={pkg?.id} />
          </div>
          <ContactSidebar />
        </div>
      </section>
    </main>
  );
};

export default ContactPage;
