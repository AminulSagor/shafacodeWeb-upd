import Link from 'next/link';
import { ArrowRight, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { pricingFaqs } from '@/data/pricing';

/**
 * "Pricing questions": heading on the left, every answer visible on the
 * right (nothing behind a click), plus FAQPage structured data.
 */
const PricingFaq = () => {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: pricingFaqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <section
      aria-labelledby="pricing-faq-title"
      className="border-t border-white/10 px-4 py-16 sm:px-10 lg:py-24"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }}
      />
      <div className="mx-auto grid max-w-300 gap-10 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-x-16">
        <div data-reveal="left" className="flex flex-col items-start gap-5 lg:sticky lg:top-32 lg:self-start">
          <h2 id="pricing-faq-title" className="type-h2 text-white">
            Pricing <em className="text-brand">Questions</em>
          </h2>
          <p className="text-body">
            Can&apos;t find your answer? Talk to us directly. We usually reply within 12 hours.
          </p>
          <Button asChild variant="outline-dark" size="lg" className="group h-11 px-5">
            <Link href="/contact">
              Contact Us
              <ArrowRight className="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
        <dl className="flex flex-col">
          {pricingFaqs.map((item, i) => (
            <div
              key={item.q}
              data-reveal
              style={{ '--reveal-delay': `${i * 70}ms` } as React.CSSProperties}
              className="flex flex-col gap-3 border-b border-white/10 py-6 first:pt-0 md:py-7 md:first:pt-0"
            >
              <dt className="flex items-start justify-between gap-6 text-lg font-medium text-white">
                {item.q}
                <span
                  className="grid size-6 shrink-0 place-items-center rounded-full bg-brand text-brand-ink"
                  aria-hidden
                >
                  <Minus className="size-3.5" strokeWidth={2.5} />
                </span>
              </dt>
              <dd className="text-body lg:pr-10">{item.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default PricingFaq;
