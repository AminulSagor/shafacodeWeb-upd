import Image from 'next/image';
import { getJobs } from '@/actions/jobs/get-jobs';
import JobList from './job-list';
import DrawLine from './draw-line';

const hiringSteps = [
  { title: 'Apply online', text: 'Submit your details through our streamlined portal.' },
  { title: 'Portfolio/CV review', text: 'Our team carefully evaluates your past work and experience.' },
  { title: 'Short interview', text: 'A brief conversation to align on goals and cultural fit.' },
  { title: 'Task or skill test', text: 'A practical assessment of your technical capabilities.' },
  { title: 'Final selection', text: 'Comprehensive review and offer extension.' },
  { title: 'Onboarding', text: "Welcome to the team. Let's build something great." },
];

const OPEN_APPLICATION_MAIL =
  'mailto:aminulislamsagor@shafacode.com?subject=Open%20Application';

const OpenPositions = async () => {
  const jobs = await getJobs();
  const list = jobs
    .filter((j) => j.slug && j.title)
    .map(({ title, slug, department, type, location }) => ({
      title,
      slug,
      department,
      type,
      location,
    }));

  return (
    <>
      {/* Figma 1:3288 */}
      <section
        id="open-positions"
        className="scroll-mt-24 bg-black/25 px-4 py-20 sm:px-8 lg:px-32 lg:py-30"
      >
        <div className="mx-auto max-w-256">
          <JobList jobs={list} />
        </div>
      </section>

      {/* Figma 1:3373 */}
      <section className="relative overflow-hidden bg-surface px-4 py-20 sm:px-8 lg:py-30">
        <div aria-hidden className="absolute inset-x-0 top-1/2 hidden h-px bg-white/5 md:block" />
        <div className="relative mx-auto max-w-224">
          <div className="text-center">
            <h2
              data-reveal
              className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl sm:leading-18"
            >
              Our Hiring Process
            </h2>
            <p
              data-reveal
              style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
              className="mx-auto mt-4 max-w-144 text-base font-light leading-6 text-body"
            >
              A systematic, transparent journey designed to find the best fit
              for both of us.
            </p>
          </div>

          <ol className="relative mt-14 flex flex-col gap-12 py-8 sm:mt-20 sm:gap-16">
            <DrawLine className="absolute inset-y-0 left-2 w-px md:left-1/2 md:-translate-x-1/2">
              <Image src="/careers/process-line.png" alt="" fill unoptimized className="object-cover" />
            </DrawLine>
            {hiringSteps.map((s, i) => {
              const left = i % 2 === 0;
              const num = String(i + 1).padStart(2, '0');
              return (
                <li
                  key={s.title}
                  data-reveal={left ? 'left' : 'right'}
                  style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
                  className="group relative grid items-center pl-10 md:grid-cols-2 md:pl-0"
                >
                  <span
                    aria-hidden
                    className="absolute left-2 top-2.5 size-4 -translate-x-1/2 rounded-full border-2 border-brand/50 bg-surface transition-[border-color,box-shadow] duration-500 group-hover:border-brand group-hover:shadow-brand-glow md:left-1/2 md:top-1/2 md:-translate-y-1/2"
                  />
                  <div
                    className={`flex flex-col gap-2 opacity-60 transition-opacity duration-500 group-hover:opacity-100 ${
                      left ? 'md:pr-16 md:text-right' : 'md:order-2 md:pl-16'
                    }`}
                  >
                    <h3 className="text-xl font-medium leading-9 text-white sm:text-2xl">
                      <span className="mr-3 text-brand/70 md:hidden">{num}</span>
                      {s.title}
                    </h3>
                    <p className="text-base font-light leading-6 text-body">{s.text}</p>
                  </div>
                  <div
                    aria-hidden
                    className={`hidden text-6xl font-bold leading-16 text-white/5 transition-colors duration-500 group-hover:text-brand/15 md:block ${
                      left ? 'md:pl-16' : 'md:order-1 md:pr-16 md:text-right'
                    }`}
                  >
                    {num}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Figma 1:3437 */}
      <section
        id="open-application"
        className="relative scroll-mt-24 bg-linear-to-t from-brand/5 via-surface/60 to-surface px-4 py-20 sm:px-8 lg:py-32"
      >
        <div
          data-reveal="scale"
          className="mx-auto flex max-w-192 flex-col items-center gap-6 rounded-3xl border border-white/10 bg-surface/40 px-6 py-14 text-center backdrop-blur-sm sm:px-24 sm:py-24"
        >
          <Image
            src="/careers/mail.svg"
            alt=""
            width={38}
            height={30}
            className="motion-safe:animate-float"
          />
          <h2 className="pt-2 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl md:leading-17.5">
            Don&apos;t See the Right Role?
          </h2>
          <p className="max-w-144 pb-4 text-lg font-light leading-7.5 text-body sm:text-xl">
            We&apos;re always looking for exceptional talent. Drop us your resume
            and let&apos;s start a conversation.
          </p>
          <a
            href={OPEN_APPLICATION_MAIL}
            className="inline-flex items-center justify-center rounded-full border border-brand px-8 py-5 text-sm font-semibold uppercase tracking-wider text-brand transition-[background-color,color,box-shadow,transform] duration-300 hover:bg-brand hover:text-brand-ink hover:shadow-brand-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-safe:hover:-translate-y-0.5 sm:px-10 sm:text-base"
          >
            Submit Open Application
          </a>
        </div>
      </section>
    </>
  );
};

export default OpenPositions;
