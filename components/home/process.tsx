import { ProcessCard, ProcessFlow, type ProcessStep } from './process-flow';

const steps: ProcessStep[] = [
  { n: '01', title: 'Discovery', text: 'Mapping the ecosystem.', tag: 'LAT: 40.7128', icon: '/process/discovery.svg', iconW: 36, iconH: 36, angle: 130 },
  { n: '02', title: 'Planning', text: 'Defining the architecture.', tag: 'SEQ: 1024', icon: '/process/planning.svg', iconW: 22, iconH: 36, angle: 234 },
  { n: '03', title: 'UI Design', text: 'Sculpting the interface.', tag: 'DPI: 300', icon: '/process/design.svg', iconW: 40, iconH: 40, angle: -88 },
  { n: '04', title: 'Development', text: 'Forging the core.', tag: 'BUILD: SUCCESS', icon: '/process/development.svg', iconW: 40, iconH: 24, angle: -58 },
  { n: '05', title: 'Testing', text: 'Stress-testing the limits.', tag: 'QA: 99.9%', icon: '/process/testing.svg', iconW: 32, iconH: 36, angle: 53 },
  { n: '06', title: 'Launch', text: 'Deploying for impact.', tag: 'STATUS: LIVE', icon: '/process/launch.svg', iconW: 40, iconH: 40, angle: 89 },
];

/** "A Kinetic Methodology" (Figma Old Design 1:512). */
const Process = () => {
  return (
    <section id="process" className="relative scroll-mt-24 overflow-hidden px-4 py-24 sm:px-6 lg:py-30">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-3/4 bg-linear-to-b from-lime-900/35 to-transparent" />
      <div className="relative mx-auto max-w-4xl text-center">
        <h2 data-reveal className="text-3xl leading-tight font-medium tracking-tight sm:text-4xl lg:text-5xl/[1.2]">
          A Kinetic Methodology
          <span className="block bg-linear-to-r from-white to-brand bg-clip-text text-transparent">
            From Abstract Idea to Scalable
          </span>
          <em className="block">Infrastructure</em>
        </h2>
        <p data-reveal style={{ '--reveal-delay': '120ms' } as React.CSSProperties} className="mx-auto mt-4 max-w-3xl text-base/relaxed text-body sm:text-lg/7">
          Our process isn&apos;t a list. It&apos;s a high precision engineering cycle designed to accelerate your vision with surgical accuracy.
        </p>
      </div>

      <div className="relative mx-auto mt-16 hidden max-w-256 lg:mt-24 lg:block">
        <ProcessFlow steps={steps} />
      </div>

      {/* Below desktop: the same stages as a numbered flow. */}
      <ol aria-label="Our process" className="relative mx-auto mt-14 grid max-w-2xl gap-4 sm:grid-cols-2 lg:hidden">
        {steps.map((s, i) => (
          <li key={s.n} data-reveal style={{ '--reveal-delay': `${i * 70}ms` } as React.CSSProperties} className="group">
            <ProcessCard step={s} />
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Process;
