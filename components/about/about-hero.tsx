import Image from 'next/image';

import { revealDelay } from './reveal';

/** Figma: About Us Page > hero (1:1318). */
const AboutHero = () => (
  <section className="relative overflow-hidden bg-radial-[ellipse_80%_60%_at_50%_0%] from-brand-line/30 to-transparent to-70% px-4 pb-16 pt-36 text-center sm:pt-45">
    <div className="mx-auto flex max-w-256 flex-col items-center">
      <h1
        data-reveal
        className="font-heading text-4xl font-medium leading-tight tracking-tight sm:text-5xl sm:leading-12.5 sm:tracking-tighter"
      >
        A Transparent{' '}
        <br className="hidden sm:block" />
        <em className="bg-linear-to-r from-brand to-brand-line bg-clip-text pr-1 text-transparent">
          Software Team
        </em>{' '}
        Built for <br className="hidden sm:block" />
        Growing Businesses
      </h1>
      <p
        data-reveal
        style={revealDelay(120)}
        className="mt-6 max-w-190 font-heading text-lg font-light leading-7 text-body/80 sm:text-xl"
      >
        ShafaCode is a software development and digital product agency helping
        businesses design, build, and launch reliable websites, apps, SaaS
        platforms, custom software, and IoT solutions.
      </p>
      <div data-reveal="fade" style={revealDelay(240)} className="mt-14 sm:mt-18">
        <a
          href="#story"
          className="group inline-flex items-center gap-2 border-b border-brand pb-1.25 text-base uppercase tracking-wide text-brand outline-none transition-colors hover:border-brand-line hover:text-brand-line focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:ring-offset-4 focus-visible:ring-offset-surface"
        >
          Our Story
          <Image
            src="/about/arrow-down.svg"
            alt=""
            width={12}
            height={12}
            unoptimized
            className="transition-transform duration-300 motion-safe:group-hover:translate-y-0.5"
          />
        </a>
      </div>
    </div>
  </section>
);

export default AboutHero;
