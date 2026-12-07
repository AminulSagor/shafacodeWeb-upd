'use client';

import { useEffect, useId, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';

import { cn } from '@/lib/utils';
import { AnimatedNumber } from '@/components/shared/animated-number';
import { ChipRadioGroup } from '@/components/shared/chip-radio-group';
import { site } from '@/data/site';

type City = { label: string; zone: string };

const CITIES: City[] = [
  { label: 'London', zone: 'Europe/London' },
  { label: 'Berlin', zone: 'Europe/Berlin' },
  { label: 'Dubai', zone: 'Asia/Dubai' },
  { label: 'New York', zone: 'America/New_York' },
];

const noopSubscribe = () => () => {};

// Bangladesh has no daylight saving time, so its offset is a constant.
const TEAM_OFFSET = site.workingHours.utcOffset * 60; // minutes
const TEAM_START = site.workingHours.start * 60; // minutes, Bangladesh time
const TEAM_END = site.workingHours.end * 60;
const VISITOR_START = 9 * 60; // minutes, visitor's time
const VISITOR_END = 18 * 60;
const DAYS = [-1440, 0, 1440]; // the visitor's day can fall on either side of ours

/** One cached formatter per zone (null if the browser does not know the zone). */
const formatters = new Map<string, Intl.DateTimeFormat | null>();
function formatterFor(zone: string) {
  if (!formatters.has(zone)) {
    let f: Intl.DateTimeFormat | null = null;
    try {
      f = new Intl.DateTimeFormat('en-US', {
        timeZone: zone,
        hourCycle: 'h23',
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
      });
    } catch {
      // unknown zone
    }
    formatters.set(zone, f);
  }
  return formatters.get(zone) ?? null;
}

/**
 * Current UTC offset of an IANA zone in minutes: the zone's wall clock read
 * as UTC, minus the real time. Works without timeZoneName: 'shortOffset'.
 */
function offsetMinutes(zone: string, at: Date) {
  const f = formatterFor(zone);
  if (!f) return 0;
  const p: Record<string, number> = {};
  for (const part of f.formatToParts(at)) p[part.type] = Number(part.value);
  const wall = Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute, p.second);
  return Math.round((wall - at.getTime()) / 60_000);
}

/** The part of [from, to) inside hour h, in minutes from the start of that hour. */
function inHour(h: number, from: number, to: number): [number, number] | null {
  const a = Math.max(h * 60, from);
  const b = Math.min(h * 60 + 60, to);
  return b > a ? [a - h * 60, b - h * 60] : null;
}

/** Position of such a part inside its hour cell. */
const fill = ([a, b]: [number, number]): CSSProperties => ({
  left: `${(a / 60) * 100}%`,
  width: `${((b - a) / 60) * 100}%`,
});

const hm = (min: number) => {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${h}h${m ? ` ${m}m` : ''}`;
};
const hmLong = (min: number) => {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${h} ${h === 1 ? 'hour' : 'hours'}${m ? ` ${m} minutes` : ''}`;
};

const reduceQuery = '(prefers-reduced-motion: reduce)';
function subscribeReduce(cb: () => void) {
  const m = window.matchMedia(reduceQuery);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
}
const useReducedMotion = () =>
  useSyncExternalStore(subscribeReduce, () => window.matchMedia(reduceQuery).matches, () => false);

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
    <circle cx="60" cy="60" r="57" className="fill-black/30 stroke-white/20" strokeWidth="1.5" />
    <circle cx="60" cy="60" r="49" fill="none" className="stroke-white/10" strokeWidth="1" />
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
          className={quarter ? 'stroke-brand' : major ? 'stroke-body/70' : 'stroke-white/20'}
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
const secondsOfDay = (epoch: number, offsetMin: number) =>
  (((epoch + offsetMin * 60) % 86_400) + 86_400) % 86_400;

/**
 * Analog clock. Hands sweep in from 12 the first time the card scrolls into
 * view, then the second hand ticks with a small overshoot. The server render
 * and the first client frame show the hands at 12 (no time on the server).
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
  const [intro, setIntro] = useState(true);
  useEffect(() => {
    if (!entered) return;
    const t = setTimeout(() => setIntro(false), 1400);
    return () => clearTimeout(t);
  }, [entered]);

  const reduced = useReducedMotion();
  // The hands wait at 12 until the card is in view, then sweep in.
  const s = entered && sod !== null ? sod : 0;

  // Angles stay within one turn, so a sweep never spins more than once. A hand
  // that moves back while the city stays the same has passed 12 (or the tab
  // slept): it jumps instead of spinning backwards. A new city still turns.
  const [last, setLast] = useState({ label, s, back: [false, false, false] });
  if (last.label !== label || last.s !== s) {
    const same = last.label === label;
    setLast({
      label,
      s,
      back: [43_200, 3600, 60].map((unit) => same && s % unit < last.s % unit),
    });
  }
  const [hourBack, minuteBack, secondBack] = last.back;

  const hand = (deg: number, back: boolean, ticking: boolean): CSSProperties => ({
    transform: `rotate(${deg}deg)`,
    transformOrigin: '60px 60px',
    transition:
      reduced || back
        ? 'none'
        : intro
          ? 'transform 1300ms cubic-bezier(0.16, 1, 0.3, 1)'
          : ticking
            ? 'transform 260ms cubic-bezier(0.34, 2.2, 0.64, 1)'
            : 'transform 900ms linear',
  });
  const digital =
    sod === null ? '--:--:--' : `${hhmm(Math.floor(sod / 60))}:${String(sod % 60).padStart(2, '0')}`;

  return (
    <figure className="flex flex-1 flex-col items-center gap-3">
      <svg viewBox="0 0 120 120" className="size-28 md:size-32" aria-hidden>
        {DIAL}
        <g style={hand(((s % 43_200) / 43_200) * 360, hourBack, false)}>
          <line x1="60" y1="64" x2="60" y2="32" strokeWidth="4" strokeLinecap="round" className="stroke-white" />
        </g>
        <g style={hand(((s % 3600) / 3600) * 360, minuteBack, false)}>
          <line x1="60" y1="66" x2="60" y2="18" strokeWidth="2.5" strokeLinecap="round" className="stroke-white" />
        </g>
        <g style={hand((s % 60) * 6, secondBack, true)} className="motion-reduce:hidden">
          <line x1="60" y1="72" x2="60" y2="14" strokeWidth="1.25" strokeLinecap="round" className="stroke-brand" />
          <circle cx="60" cy="14" r="2" className="fill-brand" />
        </g>
        <circle cx="60" cy="60" r="3.5" className="fill-brand stroke-panel" strokeWidth="1.5" />
      </svg>
      <figcaption className="flex flex-col items-center gap-1 text-center">
        <span className="text-sm font-medium text-white">{label}</span>
        <span className="text-sm tabular-nums text-white">{digital}</span>
        <span className="text-xs text-body/60">{sub}</span>
        <span
          className={cn(
            'mt-1 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs transition-colors duration-300',
            working ? 'border-brand/50 text-brand' : 'border-white/15 text-body/60'
          )}
        >
          <span className={cn('size-1.5 rounded-full', working ? 'bg-brand' : 'bg-body/50')} aria-hidden />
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
    <span
      className="pointer-events-none absolute -inset-y-1 z-10 w-0.5 -translate-x-1/2 rounded-full bg-white shadow-sm"
      style={{ left: `${pct}%` }}
    />
  );
}

/**
 * The visitor's 09:00 to 18:00 against the team's hours in Bangladesh: two
 * live clocks, then both days on a 24-hour track in Bangladesh time with a
 * moving "now" marker. Defaults to the visitor's own zone. Ported from the
 * new design.
 */
export function TimezoneOverlap({ className }: { className?: string }) {
  // The visitor's zone (null during SSR, so the server renders London).
  const own = useSyncExternalStore(
    noopSubscribe,
    () => Intl.DateTimeFormat().resolvedOptions().timeZone,
    () => null
  );
  // Live seconds on the client; null on the server (no time in the HTML).
  const epoch = useSyncExternalStore(subscribeSeconds, nowSeconds, () => null);
  const at = epoch === null ? new Date(Date.UTC(2026, 0, 15, 12)) : new Date(epoch * 1000);
  const [picked, setZone] = useState<string | null>(null);

  // Clocks sweep in and the hour count rises once the card scrolls into view.
  const ref = useRef<HTMLElement>(null);
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setEntered(true);
        io.disconnect();
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // A real city zone (Region/City), not UTC, Etc/GMT+5 or POSIX names like EST5EDT, and not ours.
  const ownUsable =
    own && /^(?!Etc\/|Asia\/(?:Dhaka|Dacca)$)[A-Za-z]+\/[\w/+-]+$/.test(own) && formatterFor(own)
      ? own
      : null;
  const cities =
    ownUsable && !CITIES.some((c) => c.zone === ownUsable)
      ? [{ label: ownUsable.split('/').pop()?.replace(/_/g, ' ') ?? 'Your city', zone: ownUsable }, ...CITIES]
      : CITIES;
  const zone = picked ?? ownUsable ?? CITIES[0].zone;
  const city = cities.find((c) => c.zone === zone) ?? cities[0];
  const offset = offsetMinutes(zone, at);
  const teamOffset = TEAM_OFFSET;
  const shift = teamOffset - offset; // add to visitor time to get Bangladesh time

  // Everything below is in minutes of the Bangladesh day. The visitor's
  // 09:00 to 18:00 lands on [vStart, vEnd), give or take a day.
  const vStart = VISITOR_START + shift;
  const vEnd = VISITOR_END + shift;
  let overlapMin = 0;
  let overlapStart: number | null = null;
  for (const d of DAYS) {
    const a = Math.max(TEAM_START, vStart + d);
    const b = Math.min(TEAM_END, vEnd + d);
    if (b > a) {
      overlapMin += b - a;
      overlapStart ??= a;
    }
  }
  const standup =
    overlapStart === null ? null : hhmm(overlapStart + Math.min(30, Math.floor(overlapMin / 2)) - shift);
  // The part of each hour the visitor works, and the part we share.
  const first = <T,>(list: (T | null)[]) => list.find((x) => x !== null) ?? null;
  const visitorPart = (h: number) => first(DAYS.map((d) => inHour(h, vStart + d, vEnd + d)));
  const sharedPart = (h: number) =>
    first(DAYS.map((d) => inHour(h, Math.max(TEAM_START, vStart + d), Math.min(TEAM_END, vEnd + d))));
  const inTeam = (h: number) => h * 60 >= TEAM_START && h * 60 < TEAM_END;

  const teamSod = epoch === null ? null : secondsOfDay(epoch, teamOffset);
  const citySod = epoch === null ? null : secondsOfDay(epoch, offset);
  const teamWorking =
    teamSod === null ? null : teamSod >= TEAM_START * 60 && teamSod < TEAM_END * 60;
  const cityWorking =
    citySod === null ? null : citySod >= VISITOR_START * 60 && citySod < VISITOR_END * 60;
  const nowPct = teamSod === null ? null : (teamSod / 86_400) * 100;

  const titleId = useId();
  const cell = (h: number, row: number) =>
    ({ '--reveal-delay': `${Math.round((h * 0.3 + row * 1.5) * 40)}ms` }) as CSSProperties;

  return (
    <section
      ref={ref}
      aria-labelledby={titleId}
      data-spotlight
      className={cn('relative rounded-2xl border border-white/10 bg-panel p-6 md:p-7', className)}
    >
      <div className="flex items-start justify-between gap-4">
        <h3 id={titleId} className="text-lg font-medium text-white">
          Your hours, our hours
        </h3>
        <span className="flex items-center gap-2 text-xs text-body/70">
          <span className="size-2 rounded-full bg-brand motion-safe:animate-glow-pulse" aria-hidden />
          Live
        </span>
      </div>
      <ChipRadioGroup
        className="mt-4"
        name={`${titleId}-city`}
        legend="Choose your city"
        options={cities.map((c) => ({ value: c.zone, label: c.label }))}
        value={zone}
        onChange={setZone}
      />

      <div className="mt-6 flex items-start gap-2 sm:gap-4">
        <Clock label="Bangladesh" sub={gmtLabel(teamOffset)} sod={teamSod} entered={entered} working={teamWorking} />
        <span className="mt-12 shrink-0 rounded-full border border-brand/50 px-2.5 py-1 text-xs tabular-nums text-brand md:mt-14">
          <span className="sr-only">{shift === 0 ? 'Bangladesh: ' : 'Bangladesh is '}</span>
          {diffLabel(shift)}
        </span>
        <Clock label={city.label} sub={gmtLabel(offset)} sod={citySod} entered={entered} working={cityWorking} />
      </div>

      <div className="mt-6 border-t border-white/10 pt-5">
        <p className="text-xs text-body/80">
          Our team in Bangladesh · {hhmm(TEAM_START)} to {hhmm(TEAM_END)}
          {teamSod !== null && <span className="text-white"> · now {hhmm(Math.floor(teamSod / 60))}</span>}
        </p>
        <div aria-hidden className="relative mt-2 grid grid-cols-24 gap-1">
          <NowMarker pct={nowPct} />
          {Array.from({ length: 24 }, (_, h) => (
            <span
              key={h}
              data-reveal="bar"
              style={cell(h, 0)}
              className={cn('h-5 rounded-sm', inTeam(h) ? 'bg-brand' : 'bg-white/8')}
            />
          ))}
        </div>
        <p className="mt-4 text-xs text-body/80">
          {city.label} · your {hhmm(VISITOR_START)} to {hhmm(VISITOR_END)}, shown in
          Bangladesh time
        </p>
        <div aria-hidden className="relative mt-2 grid grid-cols-24 gap-1">
          <NowMarker pct={nowPct} />
          {Array.from({ length: 24 }, (_, h) => {
            const v = visitorPart(h);
            const o = sharedPart(h);
            return (
              <span
                key={h}
                data-reveal="bar"
                style={cell(h, 1)}
                className="relative h-5 overflow-hidden rounded-sm bg-white/8"
              >
                {v && <span className="absolute inset-y-0 bg-white/25" style={fill(v)} />}
                {o && <span className="absolute inset-y-0 bg-brand" style={fill(o)} />}
              </span>
            );
          })}
        </div>
        <div aria-hidden className="mt-3 flex justify-between text-[11px] tabular-nums text-body/60">
          {['00', '06', '12', '18', '24'].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center gap-4 border-t border-white/10 pt-5">
        <span className="font-heading text-4xl font-medium tabular-nums text-brand" aria-hidden>
          <AnimatedNumber
            value={entered ? overlapMin : 0}
            duration={900}
            format={(n) => hm(Math.round(n / 15) * 15)}
          />
        </span>
        <span className="sr-only">{hmLong(overlapMin)}</span>
        <span className="flex flex-col">
          <span className="text-sm font-medium text-white">
            {overlapMin > 0 ? 'live overlap every weekday' : 'no live overlap, async updates daily'}
          </span>
          <span className="text-xs text-body/70">
            {standup ? `Daily standup at ${standup} ${city.label}` : 'Written update every evening, your time'}
          </span>
        </span>
      </div>
      {/* Speaks only after a city is picked, not on load or scroll. */}
      <p aria-live="polite" className="sr-only">
        {picked &&
          (overlapMin > 0
            ? `${city.label}: ${hmLong(overlapMin)} of live overlap, daily standup at ${standup} ${city.label} time.`
            : `${city.label}: no live overlap, written update every evening.`)}
      </p>
    </section>
  );
}
