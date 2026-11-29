import Image from 'next/image';
import AffiliateLeadForm from './affiliate-lead-form';
import BriefSummary from './brief-summary';
import VideoPlayer from './video-player';

const steps = [
  {
    icon: { src: '/affiliate/step-refer.svg', w: 28, h: 20 },
    title: 'Step 1: Refer',
    text: 'Share a potential project or ask the client to mention you.',
  },
  {
    icon: { src: '/affiliate/step-discuss.svg', w: 25, h: 25 },
    title: 'Step 2: Discuss',
    text: 'Our team understands the requirements, budget, and timeline.',
  },
  {
    icon: { src: '/affiliate/step-start.svg', w: 25.0584, h: 25.0882 },
    title: 'Step 3: Start',
    text: 'Once confirmed and started, your referral is recorded.',
  },
  {
    icon: { src: '/affiliate/step-earn.svg', w: 28, h: 20 },
    title: 'Step 4: Earn',
    text: 'You earn 4–6% commission based on the project value.',
  },
];

const AffiliateInfo = () => {
  return (
    <>
      {/* Figma 1:3799 */}
      <section className="bg-panel px-4 pb-24 pt-14 sm:px-8 lg:px-20">
        <div className="mx-auto max-w-280">
          <h2
            data-reveal
            className="text-center text-4xl font-medium leading-tight tracking-tight sm:text-5xl sm:leading-14.5"
          >
            How It Works
          </h2>
          <ol className="relative mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <span
              aria-hidden
              className="absolute inset-x-0 top-1/2 hidden h-px bg-white/10 lg:block"
            />
            {steps.map(({ icon, title, text }, i) => (
              <li
                key={title}
                data-reveal
                style={{ '--reveal-delay': `${i * 90}ms` } as React.CSSProperties}
                className="group relative flex flex-col items-center gap-2 rounded-lg border border-white/5 bg-panel/60 p-8 text-center backdrop-blur-sm transition-[border-color,box-shadow,transform] duration-500 hover:border-brand/40 hover:shadow-2xl hover:shadow-brand/5 motion-safe:hover:-translate-y-1"
              >
                <span
                  className={`grid size-16 place-items-center rounded-full border border-brand/30 bg-panel transition-[border-color,box-shadow] duration-500 group-hover:border-brand/70 group-hover:shadow-brand-glow ${
                    i === steps.length - 1 ? 'shadow-xl shadow-brand/10' : ''
                  }`}
                >
                  <Image
                    src={icon.src}
                    alt=""
                    width={icon.w}
                    height={icon.h}
                    className="transition-transform duration-500 motion-safe:group-hover:scale-110"
                  />
                </span>
                <h3 className="pt-2 text-lg font-bold leading-7">{title}</h3>
                <p className="max-w-49 text-sm font-medium leading-snug tracking-wide text-body">
                  {text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Figma 1:3837 */}
      <section className="border-y border-white/5 px-4 py-20 sm:px-8 lg:py-30">
        <div
          data-reveal="scale"
          className="relative mx-auto max-w-224 overflow-hidden rounded-xl border border-white/5 bg-panel/60 p-6 shadow-2xl shadow-brand/10 backdrop-blur-sm sm:p-10"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute right-0 top-0 size-64 rounded-full bg-brand/5 blur-3xl motion-safe:animate-glow-pulse"
          />
          <div className="relative flex flex-col items-center gap-10 md:flex-row">
            <div className="md:w-88.5 md:shrink-0">
              <h2 className="text-4xl font-medium leading-tight tracking-tight sm:text-5xl sm:leading-14.5">
                Transparent Earnings
              </h2>
              <p className="mt-4 text-base leading-6 text-body">
                Our commission structure is straightforward, rewarding you fairly
                for connecting us with quality projects.
              </p>
            </div>
            <div className="w-full rounded-lg border border-brand/20 bg-surface px-4 py-8 text-center sm:px-8 md:w-105">
              <p className="text-sm font-medium uppercase leading-3.5 tracking-wider text-body">
                Example Scenario
              </p>
              <p className="mt-2 border-b border-white/10 pb-2 font-heading text-2xl leading-9 sm:text-3xl">
                Project Value: <span className="text-brand">৳200,000</span>
              </p>
              <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 rounded bg-panel p-2 sm:justify-between">
                <span className="text-base leading-6 text-zinc-200">Estimated Commission</span>
                <span className="font-heading text-3xl font-medium text-brand">
                  ৳8K - ৳12K
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Not in Figma: the explainer videos and summary kept from the live page. */}
      <section className="px-4 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto flex max-w-224 flex-col gap-6">
          <VideoPlayer />
          <BriefSummary />
        </div>
      </section>

      {/* Figma 1:3856 */}
      <section
        id="join"
        className="scroll-mt-24 border-y border-white/5 px-4 py-20 sm:px-8 lg:py-30"
      >
        <div data-reveal className="mx-auto max-w-144">
          <AffiliateLeadForm />
        </div>
      </section>
    </>
  );
};

export default AffiliateInfo;
