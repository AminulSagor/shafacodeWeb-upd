import { ProcessCard, ProcessFlow, type ProcessStep } from './process-flow';

const steps: ProcessStep[] = [
  { n: '01', title: 'Discovery', text: 'We learn your goals and users.', icon: '/process/discovery.svg', iconW: 36, iconH: 36, angle: 130 },
  { n: '02', title: 'Planning', text: 'Scope, timeline and budget.', icon: '/process/planning.svg', iconW: 22, iconH: 36, angle: 234 },
  { n: '03', title: 'UI Design', text: 'Screens you review early.', icon: '/process/design.svg', iconW: 40, iconH: 40, angle: -88 },
  { n: '04', title: 'Development', text: 'Built in short, tested sprints.', icon: '/process/development.svg', iconW: 40, iconH: 24, angle: -58 },
  { n: '05', title: 'Testing', text: 'Checked on real devices.', icon: '/process/testing.svg', iconW: 32, iconH: 36, angle: 53 },
  { n: '06', title: 'Launch', text: 'Go live, with support after.', icon: '/process/launch.svg', iconW: 40, iconH: 40, angle: 89 },
];

/** Process section (Figma Old Design 1:512). */
const Process = () => {
  return (
    <section id="process" className="relative scroll-mt-24 overflow-hidden px-4 py-16 sm:px-6 lg:py-20">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-3/4 bg-linear-to-b from-lime-900/35 to-transparent" />
      <div className="relative mx-auto max-w-4xl text-center">
        <h2 data-reveal className="type-h2">
          How We Work
          <span className="block bg-linear-to-r from-white to-brand bg-clip-text text-transparent">
            From First Idea to <em>Launch</em>
          </span>
        </h2>
        <p data-reveal style={{ '--reveal-delay': '120ms' } as React.CSSProperties} className="mx-auto mt-5 max-w-2xl text-body">
          Six clear steps. You review the work at the end of each one, so you always know what is done and what comes next.
        </p>
      </div>

      <div className="relative mx-auto mt-14 hidden max-w-256 lg:block">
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
