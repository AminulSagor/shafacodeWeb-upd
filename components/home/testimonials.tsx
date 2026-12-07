import { Quote } from 'lucide-react';
import { testimonials } from '@/data/home';

const initials = (name: string) =>
  name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2);

const Testimonials = () => {
  return (
    <section className="bg-gradient-to-b from-transparent via-[#1b2a0c]/60 to-transparent px-4 py-20 lg:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <h2 data-reveal className="type-h2">
          What Clients Say
          <em className="block text-brand">About Working With Us</em>
        </h2>
        <p
          data-reveal
          style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
          className="mt-6 text-body"
        >
          Real feedback builds trust. We deliver engineering excellence that speaks for itself.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-6">
        {testimonials.map((t, i) => (
          <figure
            key={t.name}
            data-reveal
            style={{ '--reveal-delay': `${i * 110}ms` } as React.CSSProperties}
            className={`flex flex-col rounded-2xl border border-white/10 bg-[#0f1110] p-8 transition-[border-color,box-shadow,translate] duration-300 hover:border-brand/30 hover:shadow-brand-soft motion-safe:hover:-translate-y-1 md:col-span-3 ${i === 2 ? 'md:col-span-4 md:col-start-2' : ''}`}
          >
            <Quote className="h-7 w-7 fill-brand/70 text-brand/70" />
            <blockquote className="mt-4 flex-1 text-lg font-medium leading-snug">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-brand/60 bg-panel text-xs font-semibold text-brand">
                {initials(t.name)}
              </span>
              <span>
                <span className="block text-sm font-semibold">{t.name}</span>
                <span className="block text-xs text-slate-400">{t.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
