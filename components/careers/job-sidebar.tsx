import Image from 'next/image';
import Link from 'next/link';
import capitalizeWords from '@/helper/capitalized-words';

const benefits = [
  { icon: '/careers/benefit-growth.svg', w: 12, h: 7, text: 'Clear growth path' },
  { icon: '/careers/benefit-health.svg', w: 11.667, h: 11.667, text: 'Health & wellness support' },
  { icon: '/careers/benefit-stipend.svg', w: 11.667, h: 9.333, text: 'Learning budget' },
];

/** Job details sidebar (Figma 1:3543). */
const JobSidebar = ({ applyHref, department }: { applyHref: string; department: string }) => {
  const dept = capitalizeWords(department);
  return (
    <aside className="flex flex-col gap-4 lg:sticky lg:top-28">
      <div
        data-reveal="right"
        className="flex flex-col gap-5 rounded-xl bg-panel/80 p-8 backdrop-blur-md"
      >
        <h2 className="text-3xl font-medium leading-tight">Ready to build?</h2>
        <p className="text-base leading-6 text-body">
          Join our team of rigorous engineers pushing the boundaries of the web.
        </p>
        <Link
          href={applyHref}
          className="flex h-12 items-center justify-center rounded-lg bg-brand px-6 font-heading text-sm font-bold uppercase tracking-wide text-brand-ink shadow-lg shadow-brand/30 transition-[transform,box-shadow] duration-300 hover:shadow-brand-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-panel motion-safe:hover:scale-105"
        >
          Apply now
        </Link>
      </div>

      <div
        data-reveal="right"
        style={{ '--reveal-delay': '90ms' } as React.CSSProperties}
        className="flex flex-col gap-2 rounded-xl bg-panel/80 p-8 backdrop-blur-md"
      >
        <h3 className="font-sans text-sm font-medium uppercase leading-3.5 tracking-wider text-brand">
          The team
        </h3>
        <p className="text-base leading-6 text-body">
          {dept
            ? `You'll join our ${dept} team: a small, focused group that ships real products for clients around the world.`
            : "You'll join a small, focused team that ships real products for clients around the world."}
        </p>
      </div>

      <div
        data-reveal="right"
        style={{ '--reveal-delay': '180ms' } as React.CSSProperties}
        className="flex flex-col gap-4 rounded-xl bg-panel/80 p-8 backdrop-blur-md"
      >
        <h3 className="font-sans text-sm font-medium uppercase leading-3.5 tracking-wider text-brand">
          Benefits
        </h3>
        <ul className="flex flex-col gap-3">
          {benefits.map((b) => (
            <li key={b.text} className="flex items-center gap-2 text-base leading-6 text-zinc-200">
              <span className="grid w-3 place-items-center">
                <Image src={b.icon} alt="" width={b.w} height={b.h} />
              </span>
              {b.text}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default JobSidebar;
