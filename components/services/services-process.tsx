import type { CSSProperties } from 'react';
import { cn } from '@/lib/utils';
import { hanken } from './fonts';

const steps = [
  {
    title: 'Discovery & Requirement Analysis',
    text: 'Deep dive into your business logic and project goals.',
  },
  {
    title: 'UX Planning & System Flow',
    text: 'Architecting user journeys and technical infrastructure.',
  },
  {
    title: 'UI Design & Prototype',
    text: 'Creating high-fidelity, interactive visual designs.',
  },
  {
    title: 'Development & Integration',
    text: 'Writing clean, scalable code and connecting APIs.',
  },
  {
    title: 'Testing & Quality Assurance',
    text: 'Rigorous testing for performance and security.',
  },
  {
    title: 'Launch & Support',
    text: 'Deployment and ongoing maintenance strategy.',
  },
];

/** "How We Turn Services Into Real Products" (Figma 1:2488). */
export function ServicesProcess() {
  return (
    <section className="border-t border-white/5 px-4 py-20 sm:px-8 lg:px-20 lg:py-30">
      <div className="mx-auto max-w-280">
        <div className="text-center">
          <h2
            data-reveal
            className={cn(hanken.className, 'text-4xl font-medium leading-tight text-white sm:text-5xl')}
          >
            How We Turn Services Into Real Products
          </h2>
          <p
            data-reveal
            style={{ '--reveal-delay': '100ms' } as CSSProperties}
            className="mx-auto mt-8 max-w-168 text-base leading-6 text-body/80"
          >
            Our high-precision development lifecycle ensures every project is delivered with
            technical excellence and design clarity.
          </p>
        </div>

        <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, i) => (
            <li
              key={step.title}
              data-reveal
              style={{ '--reveal-delay': `${(i % 3) * 90 + Math.floor(i / 3) * 60}ms` } as CSSProperties}
              className="group relative overflow-hidden rounded-xl border border-white/5 bg-surface/60 p-8 backdrop-blur-sm transition-[transform,border-color,box-shadow] duration-300 hover:border-brand/40 hover:shadow-lg hover:shadow-brand/10 motion-safe:hover:-translate-y-1"
            >
              {/* Lime hairline that draws in on hover. */}
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-linear-to-r from-brand/0 via-brand/70 to-brand/0 transition-transform duration-500 group-hover:scale-x-100"
              />
              <span className="block text-sm font-medium leading-3.5 tracking-wider text-brand/50 transition-colors duration-300 group-hover:text-brand">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-2 font-sans text-sm font-bold uppercase leading-3.5 tracking-wider text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-base leading-6 text-body">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
