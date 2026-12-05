import Image from 'next/image';
import Link from 'next/link';
import { Banknote } from 'lucide-react';
import capitalizeWords from '@/helper/capitalized-words';

type Props = {
  title: string;
  department: string;
  type: string;
  /** "Paid", "Paid stipend", "Unpaid", or empty. */
  compensation?: string;
  location: string;
  applyHref: string;
};

/** Job hero shared by the job details and apply pages (Figma 1:3451). */
const JobHero = ({ title, department, type, compensation, location, applyHref }: Props) => {
  const dept = capitalizeWords(department);
  const chips = [
    { icon: '/careers/chip-type.svg', w: 16.667, h: 15.833, text: type },
    { icon: '/careers/chip-location.svg', w: 16.667, h: 16.667, text: location },
  ].filter((c) => c.text);

  return (
    <section className="bg-radial-[ellipse_at_top] from-brand/20 via-surface/0 via-60% to-transparent px-4 pb-6 pt-32 sm:px-8 sm:pt-45 lg:px-20">
      <div className="mx-auto flex max-w-280 flex-col items-start gap-4">
        <nav aria-label="Breadcrumb" data-reveal="fade">
          <ol className="flex flex-wrap items-center gap-2 text-sm font-medium uppercase leading-3.5 tracking-wider text-body">
            <li>
              <Link
                href="/careers"
                className="rounded transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                Careers
              </Link>
            </li>
            {dept && (
              <li className="flex items-center gap-2">
                <Image src="/careers/chevron.svg" alt="" width={4} height={7} className="h-1.75 w-auto" />
                <Link
                  href="/careers#open-positions"
                  className="rounded transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  {dept}
                </Link>
              </li>
            )}
            <li className="flex items-center gap-2">
              <Image src="/careers/chevron.svg" alt="" width={4} height={7} className="h-1.75 w-auto" />
              <span aria-current="page" className="text-brand">
                {title}
              </span>
            </li>
          </ol>
        </nav>

        <h1
          data-reveal
          className="max-w-224 pt-4 type-h1 text-white"
        >
          {title}
        </h1>

        {(chips.length > 0 || compensation) && (
          <ul
            data-reveal
            style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
            className="flex flex-wrap items-center gap-4"
          >
            {chips.map((c) => (
              <li
                key={c.icon}
                className="flex items-center gap-2 rounded-full border border-brand/30 bg-white/10 px-4.25 py-2.25 text-base leading-6 text-zinc-200 shadow-md shadow-brand/10"
              >
                <Image src={c.icon} alt="" width={c.w} height={c.h} />
                {c.text}
              </li>
            ))}
            {compensation && (
              <li className="flex items-center gap-2 rounded-full border border-brand/30 bg-white/10 px-4.25 py-2.25 text-base leading-6 text-zinc-200 shadow-md shadow-brand/10">
                <Banknote className="size-4 text-brand" aria-hidden />
                {compensation}
              </li>
            )}
          </ul>
        )}

        <Link
          href={applyHref}
          data-reveal
          style={{ '--reveal-delay': '180ms' } as React.CSSProperties}
          className="group inline-flex items-center gap-2 rounded-lg px-0 pb-4 pt-8 text-sm font-bold uppercase leading-3.5 tracking-wider text-zinc-200 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:px-8"
        >
          Apply for this role
          <Image
            src="/careers/arrow-apply.svg"
            alt=""
            width={16}
            height={16}
            className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
          />
        </Link>
      </div>
    </section>
  );
};

export default JobHero;
