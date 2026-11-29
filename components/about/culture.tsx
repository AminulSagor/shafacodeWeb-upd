import Image from 'next/image';

import { culture } from '@/data/about';

import { revealDelay } from './reveal';

/** Figma: About Us Page > Culture Section (1:1505). */
const Culture = () => (
  <section className="px-4 pb-24 pt-12 sm:px-6 lg:pb-30 lg:pt-16">
    <h2
      data-reveal
      className="font-heading text-center text-3xl font-medium tracking-tight sm:text-5xl sm:leading-14.5"
    >
      Our Culture &amp; Methodology
    </h2>
    <ul className="mx-auto mt-10 flex max-w-245 flex-wrap justify-center gap-x-5 gap-y-4">
      {culture.map((c, i) => (
        <li key={c.label} data-reveal="scale" style={revealDelay(i * 70)}>
          <span className="group flex items-center gap-3 rounded-full border border-white/15 bg-panel px-5 py-3.5 text-sm leading-6 text-white transition-[transform,border-color,box-shadow] duration-300 ease-out-expo hover:border-brand/40 hover:shadow-lg hover:shadow-brand/10 motion-safe:hover:-translate-y-0.5 sm:px-6.25 sm:py-4.25 sm:text-base">
            <Image
              src={c.icon.src}
              alt=""
              width={c.icon.width}
              height={c.icon.height}
              unoptimized
              className="transition-transform duration-300 motion-safe:group-hover:scale-110"
            />
            {c.label}
          </span>
        </li>
      ))}
    </ul>
  </section>
);

export default Culture;
