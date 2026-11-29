import { story } from '@/data/about';

import { revealDelay } from './reveal';

/** Figma: About Us Page > Story Section (1:1370). */
const Story = () => (
  <section
    id="story"
    className="relative scroll-mt-24 overflow-hidden px-4 py-20 sm:px-6 lg:py-30"
  >
    {/* Lime glow behind the logo (Figma radial fill centred at 72% / 50%). */}
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 bg-radial-[ellipse_45%_55%_at_50%_78%] from-brand/30 via-brand-ring/15 via-35% to-transparent to-75% lg:bg-radial-[ellipse_45%_55%_at_72%_50%]"
    />
    <div className="relative mx-auto flex max-w-250 flex-col gap-14 lg:flex-row lg:items-center lg:gap-20">
      <div className="lg:w-120 lg:shrink-0">
        <h2
          data-reveal
          className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl lg:leading-17.5"
        >
          Our <em className="font-normal text-brand">Story</em>
        </h2>
        <div className="mt-8 space-y-6 text-lg font-light leading-7.5 text-body lg:mt-10">
          {story.paragraphs.map((text, i) => (
            <p key={i} data-reveal style={revealDelay(100 + i * 100)}>
              {text}
            </p>
          ))}
          <blockquote
            data-reveal="left"
            style={revealDelay(320)}
            className="border-l-2 border-brand py-2 pl-6.5 font-heading font-medium text-white"
          >
            {story.quote}
          </blockquote>
        </div>
      </div>

      <div data-reveal="scale" style={revealDelay(200)} className="flex-1">
        {/* The exported logo has a black matte; Figma shows it through a
            luminance mask of itself, which drops the black. */}
        <div
          role="img"
          aria-label="ShafaCode logo"
          className="mx-auto aspect-1783/310 w-full max-w-110 animate-float bg-[url(/logo/shafacode-logo-white.png)] bg-contain bg-no-repeat mask-[url(/logo/shafacode-logo-white.png)] mask-contain mask-no-repeat mask-luminance"
        />
      </div>
    </div>
  </section>
);

export default Story;
