import type { CSSProperties } from 'react';

/** Figma: Contact Page > Hero Section (1:1051). */
const ContactHero = () => (
  <section className="bg-radial-[ellipse_80%_80%_at_top] from-brand/35 via-brand-line/15 to-transparent px-4 pb-14 pt-36 text-center sm:px-10 sm:pt-45 lg:pb-20">
    <div className="mx-auto max-w-224">
      <h1
        data-reveal
        className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
      >
        Tell Us What You Want to <span className="text-brand">Build</span>
      </h1>
      <p
        data-reveal
        style={{ '--reveal-delay': '120ms' } as CSSProperties}
        className="mx-auto mt-4 max-w-154 text-base leading-relaxed text-body sm:text-lg"
      >
        Share your project idea, goals, timeline, and budget range. Our team will
        review it and guide you with the next steps towards digital precision.
      </p>
    </div>
  </section>
);

export default ContactHero;
