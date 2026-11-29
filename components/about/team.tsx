import Image from 'next/image';

import { SHOW_TEAM_GRID, founder, initials, team, type TeamMember } from '@/data/about';
import { cn } from '@/lib/utils';

import { revealDelay } from './reveal';

// Shared card surface: hairline lime border and a corner glow (Figma "Gradient").
const cardSurface =
  'relative overflow-hidden border border-brand/20 bg-radial-[ellipse_110%_100%_at_94%_94%] from-brand/30 from-5% via-brand-ring/15 via-45% to-transparent to-90% backdrop-blur-sm transition-[transform,border-color,box-shadow] duration-500 ease-out-expo hover:border-brand/40 hover:shadow-2xl hover:shadow-brand/10 motion-safe:hover:-translate-y-1';

function Avatar({ member, className }: { member: TeamMember; className?: string }) {
  return (
    <div
      className={cn(
        'relative shrink-0 overflow-hidden rounded-full border border-brand/30 bg-linear-to-br from-brand/25 via-panel to-surface ring-0 ring-brand/30 transition-[box-shadow] duration-500 group-hover:ring-4',
        className,
      )}
    >
      {member.photo ? (
        <Image
          src={member.photo}
          alt={`Portrait of ${member.name}`}
          fill
          sizes="170px"
          className="object-cover"
        />
      ) : (
        <span
          aria-hidden
          className="absolute inset-0 flex items-center justify-center font-heading text-5xl font-medium tracking-tight text-brand"
        >
          {initials(member.name)}
        </span>
      )}
    </div>
  );
}

function ProfileLinks({ links }: { links?: TeamMember['links'] }) {
  if (!links?.length) return null;
  return (
    <ul className="flex flex-wrap gap-1.5 pt-2">
      {links.map((l) => (
        <li key={l.href}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg bg-brand px-3 py-1.5 text-xs leading-5 text-black shadow-lg shadow-brand/30 outline-none transition-[transform,box-shadow] duration-300 hover:shadow-brand/50 focus-visible:ring-2 focus-visible:ring-white motion-safe:hover:-translate-y-0.5"
          >
            {l.label}
            <Image src="/about/arrow-up-right.svg" alt="" width={9} height={9} unoptimized />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Figma: About Us Page > Team Section (1:1391). */
const Team = () => (
  <section className="px-4 py-20 sm:px-6 lg:py-30">
    <div className="mx-auto max-w-250">
      <div className="text-center">
        <h2
          data-reveal
          className="font-heading text-3xl font-medium tracking-tight sm:text-5xl sm:leading-14.5"
        >
          Meet the team behind{' '}
          <em className="bg-linear-to-r from-brand to-body bg-clip-text pr-1 text-transparent">
            ShafaCode
          </em>
        </h2>
        <p
          data-reveal
          style={revealDelay(100)}
          className="mx-auto mt-2 max-w-190 text-base leading-7 text-body sm:text-lg sm:leading-7.5"
        >
          A growing team of designers, developers, product thinkers, and problem solvers working
          together to build meaningful digital products.
        </p>
      </div>

      {/* Founder */}
      <div data-reveal style={revealDelay(150)} className="mt-12 sm:mt-20">
        <article
          className={cn(
            cardSurface,
            'group flex flex-col gap-8 rounded-2xl p-6 sm:p-10 md:flex-row md:items-center md:gap-12',
          )}
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-12">
            <Avatar member={founder} className="size-36 sm:size-42.5" />
            <div className="flex flex-col gap-4 md:w-44 md:shrink-0">
              <div>
                <h3 className="font-heading text-4xl font-normal leading-10">{founder.name}</h3>
                <p className="text-sm uppercase leading-5 tracking-wider text-brand">
                  {founder.role}
                </p>
              </div>
              <span
                aria-hidden
                className="h-px w-12 bg-brand/50 transition-[width] duration-500 group-hover:w-20"
              />
              <ProfileLinks links={founder.links} />
            </div>
          </div>
          <p className="flex-1 text-sm leading-7 text-body">{founder.bio}</p>
        </article>
      </div>

      {/* Team grid: off while data/about.ts still holds the Figma placeholder names. */}
      {SHOW_TEAM_GRID && (
        <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m, i) => (
            <li key={m.name} data-reveal style={revealDelay(i * 100)}>
              <article className={cn(cardSurface, 'group flex h-full flex-col rounded-xl')}>
                <div className="p-4.5">
                  <Avatar member={m} className="size-41.5" />
                </div>
                <div className="flex flex-1 flex-col gap-3 px-6 pb-6">
                  <div>
                    <h3 className="font-heading text-xl font-normal leading-7">{m.name}</h3>
                    <p className="text-xs uppercase leading-4 tracking-wider text-brand">
                      {m.role}
                    </p>
                  </div>
                  <p className="text-sm leading-5 text-body">{m.bio}</p>
                  {m.tags?.length ? (
                    <ul className="flex flex-wrap gap-2 pt-2" aria-label="Focus areas">
                      {m.tags.map((t) => (
                        <li
                          key={t}
                          className="rounded-xl border border-brand/20 bg-radial-[ellipse_100%_100%_at_94%_94%] from-brand/30 from-5% via-brand-ring/15 via-45% to-transparent to-90% px-2.75 py-1.25 text-xs leading-4 text-zinc-200"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  <ProfileLinks links={m.links} />
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  </section>
);

export default Team;
