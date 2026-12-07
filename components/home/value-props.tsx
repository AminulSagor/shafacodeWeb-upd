import { Check, SearchCheck } from 'lucide-react';
import { AdaptivePreview } from './adaptive-preview';
import { GrowthChart } from './growth-chart';

// `group` drives each card's hover animation; data-spotlight adds the
// pointer glow (see the spotlight rules in globals.css).
const card =
  'group relative rounded-2xl border border-white/10 bg-panel p-8 transition-[border-color,box-shadow,translate] duration-300 hover:border-brand/30 hover:shadow-brand-soft motion-safe:hover:-translate-y-1';

/** Spots on the research ring that light up, one after another, on hover. */
const findings = [
  { top: '9%', left: '70%', delay: '150ms' },
  { top: '64%', left: '91%', delay: '350ms' },
  { top: '80%', left: '18%', delay: '550ms' },
];

const ValueProps = () => {
  return (
    <section className="px-4 py-16 lg:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h2 data-reveal className="type-h2">
          Get your Software
          <em className="block font-normal text-brand/90">Without the Guesswork</em>
        </h2>
        <p
          data-reveal
          style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
          className="mt-6 text-body"
        >
          Many businesses struggle with unclear timelines, poor communication, weak UI/UX, and
          development teams that disappear after delivery. ShafaCode solves this by combining
          product planning, transparent development, and long term technical support.
        </p>
      </div>

      <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-3">
        <div
          data-reveal
          data-spotlight
          style={{ '--reveal-delay': '0ms' } as React.CSSProperties}
          className={`${card} flex flex-col md:row-span-2`}
        >
          <div className="grid flex-1 place-items-center py-8" aria-hidden>
            <div className="relative grid h-60 w-60 place-items-center rounded-full border border-brand/10 transition-[transform,border-color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-brand/25 motion-safe:group-hover:scale-105">
              {/* Radar sweep, only while hovered */}
              <span className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgb(174_248_0/0.22)_48deg,transparent_60deg)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-safe:group-hover:animate-radar" />
              {findings.map((f) => (
                <span
                  key={f.top}
                  className="absolute size-2.5 -translate-1/2 rounded-full motion-safe:scale-0 bg-brand opacity-0 shadow-[0_0_12px_var(--color-brand)] transition-[scale,opacity] duration-500 group-hover:scale-100 group-hover:opacity-100"
                  style={{ top: f.top, left: f.left, transitionDelay: f.delay }}
                />
              ))}
              <div className="relative grid h-40 w-40 place-items-center rounded-full border border-brand/30 bg-[radial-gradient(circle,rgba(170,242,0,0.25),transparent_70%)] transition-[border-color,box-shadow] duration-500 group-hover:border-brand/60 group-hover:shadow-brand-soft">
                <span className="transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-safe:group-hover:-rotate-12 motion-safe:group-hover:scale-110">
                  <SearchCheck className="size-14 text-brand motion-safe:animate-float" />
                </span>
              </div>
            </div>
          </div>
          <h3 className="text-xl">Intelligent Research</h3>
          <p className="mt-2 text-body">
            We define the scope, features, timeline, and technical direction before development
            starts.
          </p>
        </div>

        <div
          data-reveal
          data-spotlight
          style={{ '--reveal-delay': '90ms' } as React.CSSProperties}
          className={`${card} flex flex-col`}
        >
          <AdaptivePreview />
          <h3 className="mt-6 text-lg">Transparent Execution</h3>
          <p className="mt-2 text-sm text-body">
            You stay updated through every milestone, decision, and delivery phase.
          </p>
        </div>

        <div
          data-reveal
          data-spotlight
          style={{ '--reveal-delay': '180ms' } as React.CSSProperties}
          className={`${card} flex flex-col`}
        >
          <GrowthChart />
          <h3 className="mt-6 text-lg">Scalable Delivery</h3>
          <p className="mt-2 text-sm text-body">
            We build products that can grow with your users, operations, and business goals.
          </p>
        </div>

        <div data-spotlight className={`${card} grid items-center gap-6 sm:grid-cols-2 md:col-span-2`}>
          <div
            aria-hidden
            className="rounded-lg border border-white/10 bg-black/30 p-3 transition-colors duration-300 group-hover:border-brand/20"
          >
            <div className="mb-3 flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-1.5 w-1.5 rounded-full bg-white/20 transition-colors duration-300 group-hover:bg-brand"
                  style={{ transitionDelay: `${i * 120}ms` }}
                />
              ))}
            </div>
            <div className="grid h-24 place-items-center">
              <span className="relative grid size-14 place-items-center">
                <span className="absolute inset-0 rounded-full border-4 border-brand shadow-brand-soft transition-[border-color] duration-500 group-hover:border-brand/20 motion-safe:animate-glow-pulse" />
                {/* Fills to a full ring on hover, then the check pops in. */}
                <svg viewBox="0 0 56 56" className="absolute inset-0 -rotate-90">
                  <circle
                    cx="28"
                    cy="28"
                    r="26"
                    pathLength={1}
                    fill="none"
                    stroke="var(--color-brand)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="1"
                    className="[stroke-dashoffset:1] transition-[stroke-dashoffset] duration-1000 motion-reduce:transition-none ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:[stroke-dashoffset:0]"
                  />
                </svg>
                <Check
                  strokeWidth={3}
                  className="size-6 text-brand opacity-0 motion-safe:scale-0 transition-[scale,opacity] delay-0 duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-100 group-hover:opacity-100 group-hover:delay-500"
                />
              </span>
            </div>
          </div>
          <div>
            <h3 className="text-lg">Adaptive User Experience</h3>
            <p className="mt-2 text-sm text-body">
              We create interfaces that feel simple for users and powerful enough for growing
              business needs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueProps;
