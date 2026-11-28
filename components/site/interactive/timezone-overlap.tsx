'use client';

import * as React from 'react';

import { cn } from '@/lib/utils';
import { ChipRadioGroup } from '@/components/ui/chip-radio-group';
import { AnimatedNumber } from '@/components/site/interactive/animated-number';
import { site } from '@/content/site';

type City = { label: string; zone: string };

const CITIES: City[] = [
  { label: 'London', zone: 'Europe/London' },
  { label: 'Berlin', zone: 'Europe/Berlin' },
  { label: 'Dubai', zone: 'Asia/Dubai' },
  { label: 'New York', zone: 'America/New_York' },
];

const noopSubscribe = () => () => {};

const TEAM_ZONE = 'Asia/Dhaka';
const TEAM_OFFSET = site.workingHours.utcOffset * 60; // minutes
const TEAM_START = site.workingHours.start;
const TEAM_END = site.workingHours.end;
const VISITOR_START = 9;
const VISITOR_END = 18;

/** Current UTC offset of an IANA zone in minutes, via Intl (no date library). */
function offsetMinutes(zone: string, at: Date) {
  let name: string | undefined;
  try {
    name = new Intl.DateTimeFormat('en-US', { timeZone: zone, timeZoneName: 'shortOffset' })
      .formatToParts(at)
      .find((p) => p.type === 'timeZoneName')?.value;
  } catch {
    return 0;
  }
  const m = name?.match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/);
  if (!m) return 0;
  const sign = m[1] === '-' ? -1 : 1;
  return sign * (Number(m[2]) * 60 + Number(m[3] ?? 0));
}

const gmtLabel = (min: number) => {
  const sign = min < 0 ? '-' : '+';
  const h = Math.floor(Math.abs(min) / 60);
  const m = Math.abs(min) % 60;
  return `GMT${sign}${h}${m ? `:${String(m).padStart(2, '0')}` : ''}`;
};

const hhmm = (minutes: number) => {
  const m = ((minutes % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};

const diffLabel = (min: number) => {
  if (min === 0) return 'Same time';
  const h = Math.floor(Math.abs(min) / 60);
  const m = Math.abs(min) % 60;
  return `${min > 0 ? '+' : '−'}${h}h${m ? ` ${m}m` : ''}`;
};

/** Static clock face: 60 ticks and the bezel, built once (only the hands move). */
const DIAL = (
  <>
    <circle cx="60" cy="60" r="57" className="fill-surface-2 stroke-line" strokeWidth="1.5" />
    <circle cx="60" cy="60" r="49" fill="none" className="stroke-line-subtle" strokeWidth="1" />
    {Array.from({ length: 60 }, (_, i) => {
      const major = i % 5 === 0;
      const quarter = i % 15 === 0;
      return (
        <line
          key={i}
          x1="60"
          y1={quarter ? 6 : major ? 7 : 8}
          x2="60"
          y2={quarter ? 15 : major ? 13 : 10}
          strokeWidth={quarter ? 2.5 : major ? 1.6 : 0.8}
          strokeLinecap="round"
          className={quarter ? 'stroke-action-primary' : major ? 'stroke-fg-muted' : 'stroke-line'}
          transform={`rotate(${i * 6} 60 60)`}
        />
      );
    })}
  </>
);

/* One shared one-second ticker for every clock on the page. */
let ticker: ReturnType<typeof setInterval> | null = null;
const listeners = new Set<() => void>();
function subscribeSeconds(cb: () => void) {
  listeners.add(cb);
  ticker ??= setInterval(() => listeners.forEach((l) => l()), 1000);
  return () => {
    listeners.delete(cb);
    if (!listeners.size && ticker) {
      clearInterval(ticker);
      ticker = null;
    }
  };
}
const nowSeconds = () => Math.floor(Date.now() / 1000);

/** Seconds since local midnight in a zone with the given offset. */
const secondsOfDay = (epoch: number, offsetMin: number) => (((epoch + offsetMin * 60) % 86_400) + 86_400) % 86_400;

/**
 * Analog clock. Hands sweep in from 12 the first time the card scrolls into
 * view, then the second hand ticks with a small overshoot. Server render and
 * the first client frame show the hands at 12 (no time on the server).
 */
function Clock({
  label,
  sub,
  sod,
  entered,
  working,
}: {
  label: string;
  sub: string;
  sod: number | null;
  entered: boolean;
  working: boolean | null;
}) {
  const [intro, setIntro] = React.useState(true);
  React.useEffect(() => {
    if (!entered) return;
    const t = setTimeout(() => setIntro(false), 1400);
    return () => clearTimeout(t);
  }, [entered]);

  const show = entered && sod !== null;
  const s = show ? sod : 0;
  // Angles stay within one turn, so a sweep never spins more than once. The
  // step back to 12 (59 s to 0 s, and so on) jumps without a transition.
  const hand = (deg: number, wrapped: boolean, ticking: boolean): React.CSSProperties => ({
    transform: `rotate(${deg}deg)`,
    transformOrigin: '60px 60px',
    transition: wrapped
      ? 'none'
      : intro
        ? 'transform 1300ms cubic-bezier(0.16, 1, 0.3, 1)'
        : ticking
          ? 'transform 260ms cubic-bezier(0.34, 2.2, 0.64, 1)'
          : 'transform 900ms linear',
  });
  const wrap = !intro;
  const digital = show ? `${hhmm(Math.floor(s / 60))}:${String(s % 60).padStart(2, '0')}` : '--:--:--';

  return (
    <figure className="flex flex-1 flex-col items-center gap-3">
      <svg viewBox="0 0 120 120" className="size-28 md:size-32" aria-hidden>
        {DIAL}
        <g style={hand(((s % 43_200) / 43_200) * 360, wrap && s % 43_200 === 0, false)}>
          <line x1="60" y1="64" x2="60" y2="32" strokeWidth="4" strokeLinecap="round" className="stroke-fg" />
        </g>
        <g style={hand(((s % 3600) / 3600) * 360, wrap && s % 3600 === 0, false)}>
          <line x1="60" y1="66" x2="60" y2="18" strokeWidth="2.5" strokeLinecap="round" className="stroke-fg" />
        </g>
        <g style={hand((s % 60) * 6, wrap && s % 60 === 0, true)} className="motion-reduce:hidden">
          <line x1="60" y1="72" x2="60" y2="14" strokeWidth="1.25" strokeLinecap="round" className="stroke-action-primary" />
          <circle cx="60" cy="14" r="2" className="fill-action-primary" />
        </g>
        <circle cx="60" cy="60" r="3.5" className="fill-action-primary stroke-surface-2" strokeWidth="1.5" />
      </svg>
      <figcaption className="flex flex-col items-center gap-1 text-center">
        <span className="type-label text-fg">{label}</span>
        <span className="type-mono-sm text-fg tabular">{digital}</span>
        <span className="type-mono-xs text-fg-subtle">{sub}</span>
        <span
          className={cn(
            'mt-1 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 type-mono-xs transition-colors duration-(--duration-base)',
            working ? 'border-line-brand text-fg-brand' : 'border-line text-fg-subtle'
          )}
        >
          <span className={cn('size-1.5 rounded-full', working ? 'bg-action-primary' : 'bg-fg-subtle')} aria-hidden />
          {working === null ? 'Local time' : working ? 'Working now' : 'Off hours'}
        </span>
      </figcaption>
    </figure>
  );
}

/** Where "now" falls on a 24-hour track (Bangladesh time). */
function NowMarker({ pct }: { pct: number | null }) {
  if (pct === null) return null;
  return (
    <span className="pointer-events-none absolute -inset-y-1 z-10 w-0.5 -translate-x-1/2 rounded-full bg-fg shadow-sm" style={{ left: `${pct}%` }} />
  );
}

/**
 * Visitor's 09:00 to 18:00 against the team's 10:00 to 20:00 (GMT+6): two
 * live clocks, then both days on a 24-hour track in Bangladesh time with a
 * moving "now" marker. Defaults to the visitor's own zone.
 * Figma: Timezone Overlap 42:3835
 */
export function TimezoneOverlap({ className }: { className?: string }) {
  // The visitor's zone (null during SSR, so the server renders London).
  const own = React.useSyncExternalStore(
    noopSubscribe,
    () => Intl.DateTimeFormat().resolvedOptions().timeZone,
    () => null
  );
  // Live seconds on the client; null on the server (no time in the HTML).
  const epoch = React.useSyncExternalStore(subscribeSeconds, nowSeconds, () => null);
  const at = epoch === null ? new Date(Date.UTC(2026, 0, 15, 12)) : new Date(epoch * 1000);
  const [picked, setZone] = React.useState<string | null>(null);

  // Clocks sweep in and bars grow once the card scrolls into view.
  const ref = React.useRef<HTMLElement>(null);
  const [entered, setEntered] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setEntered(true);
        io.disconnect();
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const ownUsable = own && !/^(Asia\/(Dhaka|Dacca)|(Etc\/)?(UTC|GMT|Universal|Zulu))$/.test(own) ? own : null;
  const cities =
    ownUsable && !CITIES.some((c) => c.zone === ownUsable)
      ? [{ label: ownUsable.split('/').pop()?.replace(/_/g, ' ') ?? 'Your city', zone: ownUsable }, ...CITIES]
      : CITIES;
  const zone = picked ?? ownUsable ?? CITIES[0].zone;
  const city = cities.find((c) => c.zone === zone) ?? cities[0];
  const offset = offsetMinutes(zone, at);
  const teamOffset = epoch === null ? TEAM_OFFSET : offsetMinutes(TEAM_ZONE, at);
  const shift = teamOffset - offset; // add to visitor time to get BD time
  const vStart = VISITOR_START * 60 + shift;
  const vEnd = VISITOR_END * 60 + shift;

  const inVisitor = (h: number) =>
    [-1440, 0, 1440].some((d) => h * 60 + 30 >= vStart + d && h * 60 + 30 < vEnd + d);
  const inTeam = (h: number) => h >= TEAM_START && h < TEAM_END;
  const overlap = Array.from({ length: 24 }, (_, h) => inVisitor(h) && inTeam(h));
  const overlapHours = overlap.filter(Boolean).length;
  const firstOverlap = overlap.indexOf(true);
  const standup = firstOverlap >= 0 ? hhmm(firstOverlap * 60 + 30 - shift) : null;

  const teamSod = epoch === null ? null : secondsOfDay(epoch, teamOffset);
  const citySod = epoch === null ? null : secondsOfDay(epoch, offset);
  const teamWorking = teamSod === null ? null : teamSod >= TEAM_START * 3600 && teamSod < TEAM_END * 3600;
  const cityWorking = citySod === null ? null : citySod >= VISITOR_START * 3600 && citySod < VISITOR_END * 3600;
  const nowPct = teamSod === null ? null : (teamSod / 86_400) * 100;

  const titleId = React.useId();
  const cell = (h: number, row: number): React.CSSProperties => ({ '--reveal-i': (h * 0.3 + row * 1.5).toFixed(2) }) as React.CSSProperties;

  return (
    <section
      ref={ref}
      aria-labelledby={titleId}
      data-spotlight
      className={cn('relative rounded-card border border-line-subtle bg-surface-1 p-card md:p-6', className)}
    >
      <div className="flex items-start justify-between gap-4">
        <h3 id={titleId} className="type-h4 text-fg">
          Your hours, our hours
        </h3>
        <span className="flex items-center gap-2 type-mono-xs text-fg-muted">
          <span className="size-2 rounded-full bg-fg-success" aria-hidden />
          Live
        </span>
      </div>
      <ChipRadioGroup
        className="mt-1"
        name={`${titleId}-city`}
        legend={<span className="sr-only">Choose your city</span>}
        options={cities.map((c) => ({ value: c.zone, label: c.label }))}
        value={zone}
        onChange={setZone}
      />

      <div className="mt-6 flex items-start gap-2 sm:gap-4">
        <Clock label="Bangladesh" sub={gmtLabel(teamOffset)} sod={teamSod} entered={entered} working={teamWorking} />
        <span className="mt-12 shrink-0 rounded-full border border-line-brand px-2.5 py-1 type-mono-xs text-fg-brand tabular md:mt-14">
          <span className="sr-only">{shift === 0 ? 'Bangladesh: ' : 'Bangladesh is '}</span>
          {diffLabel(shift)}
        </span>
        <Clock label={city.label} sub={gmtLabel(offset)} sod={citySod} entered={entered} working={cityWorking} />
      </div>

      <div className="mt-6 border-t border-line-subtle pt-5">
        <div>
          <p className="type-caption font-normal text-fg-muted">
            Our team in Bangladesh · {hhmm(TEAM_START * 60)} to {hhmm(TEAM_END * 60)}
            {teamSod !== null && <span className="text-fg"> · now {hhmm(Math.floor(teamSod / 60))}</span>}
          </p>
          <div aria-hidden className="relative mt-2 grid grid-cols-24 gap-1">
            <NowMarker pct={nowPct} />
            {Array.from({ length: 24 }, (_, h) => (
              <span
                key={h}
                data-reveal="bar"
                style={cell(h, 0)}
                className={cn('h-5 rounded-xs', inTeam(h) ? 'bg-action-primary' : 'bg-surface-2')}
              />
            ))}
          </div>
          <p className="mt-4 type-caption font-normal text-fg-muted">
            {city.label} · your {hhmm(VISITOR_START * 60)} to {hhmm(VISITOR_END * 60)}, shown in Bangladesh time
          </p>
          <div aria-hidden className="relative mt-2 grid grid-cols-24 gap-1">
            <NowMarker pct={nowPct} />
            {Array.from({ length: 24 }, (_, h) => (
              <span
                key={h}
                data-reveal="bar"
                style={cell(h, 1)}
                className={cn('h-5 rounded-xs', overlap[h] ? 'bg-action-primary' : inVisitor(h) ? 'bg-surface-3' : 'bg-surface-2')}
              />
            ))}
          </div>
        </div>
        <div aria-hidden className="mt-3 flex justify-between type-mono-xs text-fg-subtle tabular">
          {['00', '06', '12', '18', '24'].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>

      <output aria-live="polite" aria-atomic="true" className="mt-5 flex items-center gap-4 border-t border-line-subtle pt-5">
        <span className="type-stat text-fg-brand tabular" aria-hidden>
          <AnimatedNumber value={entered ? overlapHours : 0} duration={900} format={(n) => `${Math.round(n)}h`} />
        </span>
        <span className="sr-only">{overlapHours} hours</span>
        <span className="flex flex-col">
          <span className="type-label-sm text-fg">
            {overlapHours > 0 ? 'live overlap every weekday' : 'no live overlap, async updates daily'}
          </span>
          <span className="type-caption font-normal text-fg-subtle">
            {standup ? `Daily standup at ${standup} ${city.label}` : 'Written update every evening, your time'}
          </span>
        </span>
      </output>
    </section>
  );
}
