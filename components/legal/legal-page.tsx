import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowUpRight, CalendarDays } from 'lucide-react';

import PageHero from '@/components/shared/page-hero';
import { legalDocs, type LegalDoc } from '@/data/legal';
import { cn } from '@/lib/utils';

import { RichText } from './rich-text';

const delay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties;

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

/** Shared layout for the Privacy, Terms and Cookie pages (no Figma frame). */
export default function LegalPage({ doc }: { doc: LegalDoc }) {
  const others = legalDocs.filter((d) => d.slug !== doc.slug);

  return (
    <main>
      <PageHero
        title={
          <>
            {doc.title} <em className="text-brand">{doc.accent}</em>
          </>
        }
        description={doc.description}
      >
        <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/2 px-4 py-1.5 text-sm text-body">
          <CalendarDays aria-hidden className="size-4 text-brand" />
          Last updated{' '}
          <time dateTime={doc.updated} className="text-white">
            {formatDate(doc.updated)}
          </time>
        </p>
      </PageHero>

      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-24 pt-4 sm:px-6 lg:flex-row lg:gap-16 lg:pt-8">
        {/* Table of contents */}
        <aside className="lg:w-60 lg:shrink-0" data-reveal="fade">
          <nav
            aria-labelledby="toc-heading"
            className="rounded-2xl border border-white/10 bg-panel/60 p-5 lg:sticky lg:top-28"
          >
            <h2
              id="toc-heading"
              className="font-heading text-xs font-medium uppercase tracking-widest text-body"
            >
              On this page
            </h2>
            <ol className="mt-4 space-y-1 text-sm">
              {doc.sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="group flex gap-3 rounded-md px-2 py-1.5 text-zinc-300 outline-none transition-colors hover:bg-white/5 hover:text-white focus-visible:ring-2 focus-visible:ring-brand/60"
                  >
                    <span className="w-5 shrink-0 tabular-nums text-brand/70 transition-colors group-hover:text-brand">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5">
                      {s.title}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        {/* Document */}
        <article
          className={cn(
            'prose prose-invert max-w-3xl flex-1',
            'prose-p:leading-7 prose-p:text-body prose-li:text-body prose-li:marker:text-brand',
            'prose-headings:font-heading prose-headings:font-medium prose-headings:text-white prose-h2:mb-4 prose-h2:mt-0 prose-h2:text-2xl',
            'prose-strong:font-semibold prose-strong:text-white',
            'prose-a:font-normal prose-a:text-brand prose-a:decoration-brand/40 prose-a:underline-offset-4 prose-a:hover:decoration-brand',
            'prose-code:rounded prose-code:bg-white/5 prose-code:px-1.5 prose-code:py-0.5 prose-code:font-normal prose-code:text-white prose-code:before:content-none prose-code:after:content-none'
          )}
        >
          <p data-reveal className="text-lg! leading-8!">
            <RichText text={doc.intro} />
          </p>

          {doc.sections.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-title`}
              data-reveal
              style={delay(Math.min(i, 3) * 60)}
              className="mt-12 scroll-mt-28 border-t border-white/10 pt-10"
            >
              <h2 id={`${s.id}-title`}>
                <span className="mr-3 text-brand">{i + 1}.</span>
                {s.title}
              </h2>
              {s.blocks.map((b, j) =>
                typeof b === 'string' ? (
                  <p key={j}>
                    <RichText text={b} />
                  </p>
                ) : (
                  <ul key={j}>
                    {b.list.map((item) => (
                      <li key={item}>
                        <RichText text={item} />
                      </li>
                    ))}
                  </ul>
                )
              )}
            </section>
          ))}

          {/* Related legal pages */}
          <div className="not-prose mt-16 grid gap-4 sm:grid-cols-2">
            {others.map((d, i) => (
              <div key={d.slug} data-reveal style={delay(i * 80)}>
                <Link
                  href={`/${d.slug}`}
                  className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-white/10 bg-panel/60 p-5 outline-none transition-[transform,border-color,box-shadow] duration-300 ease-out-expo hover:border-brand/40 hover:shadow-lg hover:shadow-brand/10 focus-visible:ring-2 focus-visible:ring-brand/60 motion-safe:hover:-translate-y-1"
                >
                  <span>
                    <span className="block text-xs uppercase tracking-widest text-body">
                      Also read
                    </span>
                    <span className="mt-1 block font-heading text-lg text-white">
                      {d.title} {d.accent}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-5 shrink-0 text-brand transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            ))}
          </div>
        </article>
      </div>
    </main>
  );
}
