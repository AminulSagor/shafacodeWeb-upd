import Image from 'next/image';

// Figma 1:3245: bento grid. Icon SVGs are exported at their card width with
// the glyph on the left, so they render at native size and clip on the right.
const items = [
  {
    title: 'Growth & Learning',
    desc: 'Continuous opportunities to expand your skill set and tackle complex engineering challenges through structured learning paths.',
    icon: { src: '/careers/growth.svg', w: 275.333, h: 32.5382 },
    span: '',
  },
  {
    title: 'Collaborative Culture',
    desc: 'Work alongside passionate professionals in an environment that values open communication and shared success. We believe the best ideas come from diverse perspectives working in harmony.',
    icon: { src: '/careers/culture.svg', w: 656.667, h: 20.9613 },
    span: 'md:col-span-2',
  },
  {
    title: 'Real Client Projects',
    desc: "Engage directly with impactful projects that deliver tangible value to global enterprises. Your code won't just sit in a repo; it will power businesses.",
    icon: { src: '/careers/projects.svg', w: 656.667, h: 34.9998 },
    span: 'md:col-span-2',
  },
  {
    title: 'Modern Tech Stack',
    desc: 'Utilize cutting-edge tools, frameworks, and methodologies to build robust and scalable solutions that define the future of the web.',
    icon: { src: '/careers/stack.svg', w: 275.333, h: 33.9999 },
    span: '',
  },
  {
    title: 'Remote-Friendly Workflow',
    desc: 'Flexible working arrangements designed to support a healthy work-life balance and global talent. Work from where you are most inspired.',
    icon: { src: '/careers/remote.svg', w: 275.333, h: 37.9999 },
    span: '',
  },
  {
    title: 'Mentorship & Feedback',
    desc: 'Structured guidance from industry veterans to accelerate your professional development journey. We invest in your growth as much as you invest in our code.',
    icon: { src: '/careers/mentorship.svg', w: 656.667, h: 37.9999 },
    span: 'md:col-span-2',
  },
];

const WhyWorkWithUs = () => {
  return (
    <section
      id="culture"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/5 bg-black/25 px-4 py-20 sm:px-8 lg:px-20 lg:py-30"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-radial-[ellipse_at_top] from-brand/5 to-transparent to-70%"
      />
      <div className="relative mx-auto max-w-280">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <h2
            data-reveal
            className="max-w-180 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl lg:leading-none lg:tracking-tighter"
          >
            Elevate your craft in an environment built for{' '}
            <em className="font-normal text-brand">excellence.</em>
          </h2>
          <p
            data-reveal="right"
            style={{ '--reveal-delay': '120ms' } as React.CSSProperties}
            className="shrink-0 border-l-2 border-brand pl-6.5 text-lg font-light leading-7.5 text-body lg:mt-12 lg:text-xl"
          >
            Why Work With Us?
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map(({ title, desc, icon, span }, i) => (
            <article
              key={title}
              data-reveal
              style={{ '--reveal-delay': `${(i % 3) * 90}ms` } as React.CSSProperties}
              className={`group flex min-w-0 flex-col gap-6 rounded-3xl border border-white/5 bg-surface/40 p-8 backdrop-blur-sm transition-[border-color,box-shadow,transform] duration-500 hover:border-brand/40 hover:shadow-2xl hover:shadow-brand/5 motion-safe:hover:-translate-y-1 sm:p-10 ${span}`}
            >
              <div className="overflow-hidden" style={{ height: icon.h }}>
                <Image
                  src={icon.src}
                  alt=""
                  width={icon.w}
                  height={icon.h}
                  className="max-w-none transition-transform duration-500 motion-safe:group-hover:translate-x-1.5"
                />
              </div>
              <h3 className="pt-6 text-2xl font-medium leading-tight sm:text-3xl sm:leading-10.5">
                {title}
              </h3>
              <p className="max-w-144 text-base font-light leading-6.5 text-body">
                {desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyWorkWithUs;
