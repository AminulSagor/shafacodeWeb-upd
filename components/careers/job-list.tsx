'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Briefcase } from 'lucide-react';
import capitalizeWords from '@/helper/capitalized-words';

export type JobListItem = {
  title: string;
  slug: string;
  department: string;
  type: string;
  location: string;
};

const ALL = 'all';

/** Open positions list with department filters (Figma 1:3288). */
const JobList = ({ jobs }: { jobs: JobListItem[] }) => {
  const [active, setActive] = useState(ALL);

  const departments = useMemo(() => {
    const seen = new Map<string, string>();
    for (const j of jobs) {
      const key = j.department.trim().toLowerCase();
      if (key && !seen.has(key)) seen.set(key, capitalizeWords(j.department.trim()));
    }
    return [...seen.entries()];
  }, [jobs]);

  const visible =
    active === ALL
      ? jobs
      : jobs.filter((j) => j.department.trim().toLowerCase() === active);

  return (
    <>
      <div className="flex flex-col gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end md:justify-between">
        <h2
          data-reveal
          className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl sm:leading-18"
        >
          Open <span className="text-brand">Positions</span>
        </h2>
        {departments.length > 1 && (
          <div
            role="group"
            aria-label="Filter by department"
            className="-mx-1 flex flex-wrap gap-x-4 gap-y-2 md:pb-4"
          >
            {[[ALL, 'All'] as const, ...departments].map(([key, label]) => {
              const on = active === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(key)}
                  className={`relative rounded px-1 text-sm uppercase leading-5 tracking-wider transition-colors duration-300 after:absolute after:inset-x-1 after:-bottom-1 after:h-px after:origin-left after:bg-brand after:transition-transform after:duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                    on
                      ? 'text-brand after:scale-x-100'
                      : 'text-body after:scale-x-0 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {jobs.length === 0 ? (
        <div
          data-reveal
          className="mt-16 flex flex-col items-center rounded-3xl border border-dashed border-white/10 bg-surface/40 px-6 py-14 text-center"
        >
          <span className="grid size-14 place-items-center rounded-full border border-brand/30 bg-panel text-brand motion-safe:animate-float">
            <Briefcase className="size-6" aria-hidden />
          </span>
          <h3 className="mt-6 text-2xl font-medium">No open positions right now</h3>
          <p className="mt-3 max-w-md text-base font-light leading-6.5 text-body">
            We are not hiring for a specific role at the moment, but great people
            are always welcome. Send us an open application and we will reach out
            when there is a fit.
          </p>
          <Link
            href="#open-application"
            className="mt-8 inline-flex items-center gap-3 text-sm uppercase tracking-widest text-brand transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            Send an open application
            <Image src="/careers/arrow-right.svg" alt="" width={15} height={15} />
          </Link>
        </div>
      ) : (
        <ul className="mt-8 sm:mt-16">
          {visible.map((job, i) => (
            <li
              key={job.slug}
              data-reveal
              style={{ '--reveal-delay': `${i * 70}ms` } as React.CSSProperties}
              className="border-b border-white/5"
            >
              <Link
                href={`/careers/${job.slug}`}
                className="group relative flex items-center justify-between gap-4 py-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <span
                  aria-hidden
                  className="absolute inset-y-0 -left-4 w-px origin-top scale-y-0 bg-brand transition-transform duration-500 group-hover:scale-y-100"
                />
                <div className="flex min-w-0 flex-col gap-2 transition-transform duration-500 motion-safe:group-hover:translate-x-2">
                  <h3 className="text-xl font-medium leading-9 text-white transition-colors group-hover:text-brand sm:text-2xl">
                    {job.title}
                  </h3>
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm uppercase leading-5 tracking-wider text-body">
                    {[capitalizeWords(job.department), job.location, job.type]
                      .filter(Boolean)
                      .map((m, k) => (
                        <span key={k} className="flex items-center gap-3">
                          {k > 0 && (
                            <span aria-hidden className="text-white/20">
                              •
                            </span>
                          )}
                          {m}
                        </span>
                      ))}
                  </p>
                </div>
                <span className="flex shrink-0 items-center gap-4 text-sm uppercase tracking-widest text-brand opacity-100 transition-[opacity,transform] duration-500 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100 motion-safe:md:-translate-x-2 motion-safe:md:group-hover:translate-x-0">
                  <span className="hidden sm:inline">View details</span>
                  <Image src="/careers/arrow-right.svg" alt="" width={15} height={15} />
                </span>
              </Link>
            </li>
          ))}
          {visible.length === 0 && (
            <li className="py-10 text-body">No roles in this department right now.</li>
          )}
        </ul>
      )}
    </>
  );
};

export default JobList;
