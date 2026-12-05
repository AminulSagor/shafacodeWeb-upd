import Link from 'next/link';
import { ArrowRight, MessagesSquare } from 'lucide-react';
import { services } from '@/data/home';

const tile =
  'group relative flex h-full flex-col rounded-2xl border p-6 transition-[border-color,box-shadow,translate] duration-300 hover:shadow-brand-soft motion-safe:hover:-translate-y-1';

const cardLink =
  'after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-brand';

const delay = (i: number) => ({ '--reveal-delay': `${(i % 4) * 80}ms` }) as React.CSSProperties;

const More = ({ label }: { label: string }) => (
  <span aria-hidden className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand">
    {label}
    <ArrowRight className="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
  </span>
);

const Offer = () => {
  return (
    <section
      id="services"
      className="relative scroll-mt-20 bg-[radial-gradient(ellipse_50%_30%_at_50%_0%,rgba(170,242,0,0.12),transparent_70%)] px-4 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h2 data-reveal className="type-h2">
          What We Can <em className="text-brand">Build</em> for You?
        </h2>
        <p
          data-reveal
          style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
          className="mx-auto mt-5 max-w-xl text-body"
        >
          We guide your digital product through every stage of development with precision and
          transparency.
        </p>
      </div>

      {/* Seven services and one "not sure" tile: a 4 x 2 grid on desktop. */}
      <ul className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, i) => (
          <li key={service.title} data-reveal style={delay(i)}>
            <article className={`${tile} border-white/10 bg-panel/60 hover:border-brand/40`}>
              <span className="grid size-12 place-items-center rounded-xl border border-white/10 bg-surface text-brand transition-colors duration-300 group-hover:border-brand/40">
                <service.icon className="size-6" aria-hidden />
              </span>
              <h3 className="mt-5 text-lg leading-snug font-medium">
                <Link href={service.href} className={cardLink}>
                  {service.title}
                </Link>
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-body">
                {service.description}
              </p>
              <More label="Explore" />
            </article>
          </li>
        ))}
        <li data-reveal style={delay(services.length)}>
          <article className={`${tile} border-brand/30 bg-brand/5 hover:border-brand/60`}>
            <span className="grid size-12 place-items-center rounded-xl bg-brand text-brand-ink">
              <MessagesSquare className="size-6" aria-hidden />
            </span>
            <h3 className="mt-5 text-lg leading-snug font-medium">
              <Link href="/contact" className={cardLink}>
                Not sure what you need?
              </Link>
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-body">
              Tell us the problem. We will suggest the right solution, timeline and budget.
            </p>
            <More label="Talk to us" />
          </article>
        </li>
      </ul>
    </section>
  );
};

export default Offer;
