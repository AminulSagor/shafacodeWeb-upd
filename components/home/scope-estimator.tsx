'use client';

import { useId, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { AnimatedNumber } from '@/components/shared/animated-number';
import { ChipRadioGroup } from '@/components/shared/chip-radio-group';
import {
  estimate,
  estimatorFeatures,
  formatBdtK,
  formatUsd,
  projectTypes,
  type FeatureId,
  type ProjectTypeId,
} from '@/data/pricing';

const SCALE = 800_000;
const label = 'text-[11px] font-medium uppercase tracking-widest text-body/70';

/**
 * Instant estimate: a project type plus must-have features give a price
 * range, timeline and team (table in data/pricing.ts). The numbers change
 * only when a choice is made, never on hover. "Send this scope" pre-fills
 * the contact form.
 */
export function ScopeEstimator({ className }: { className?: string }) {
  const [type, setType] = useState<ProjectTypeId>('web-app');
  const [features, setFeatures] = useState<FeatureId[]>(['accounts', 'admin', 'payments', 'integrations']);
  const uid = useId();

  const e = estimate(type, features);
  // Where the range sits on the scale, kept inside the track.
  const lowPct = Math.min(98, (e.low / SCALE) * 100);
  const highPct = Math.min(100, (e.high / SCALE) * 100);
  const toggle = (id: FeatureId, on: boolean) =>
    setFeatures((f) => (on ? [...new Set([...f, id])] : f.filter((x) => x !== id)));

  // A mobile app project already is the app: do not send the add-on twice.
  const sent = features.filter((f) => !(type === 'mobile-app' && f === 'mobile'));
  const params = new URLSearchParams({ source: 'estimator', type });
  if (sent.length) params.set('features', sent.join(','));
  const titleId = `${uid}-title`;

  return (
    <section
      aria-labelledby={titleId}
      data-spotlight
      className={cn('relative rounded-2xl border border-white/10 bg-panel p-6 md:p-7', className)}
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 id={titleId} className="text-lg font-medium text-white">
          Instant estimate
        </h3>
        <p className="text-xs text-body/70">Ballpark, not a quote</p>
      </div>

      <ChipRadioGroup
        className="mt-5"
        name={`${uid}-type`}
        legend="Project type"
        options={projectTypes.map((p) => ({ value: p.id, label: p.label }))}
        value={type}
        onChange={(v) => setType(v as ProjectTypeId)}
      />

      <fieldset className="mt-6">
        <legend className={label}>Must-haves</legend>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
          {estimatorFeatures.map((f) => {
            const id = `${uid}-${f.id}`;
            const disabled = type === 'mobile-app' && f.id === 'mobile';
            return (
              <label
                key={f.id}
                htmlFor={id}
                className={cn(
                  'flex cursor-pointer items-center gap-2.5 text-sm text-white',
                  disabled && 'cursor-not-allowed opacity-50'
                )}
              >
                <Checkbox
                  id={id}
                  checked={features.includes(f.id) || disabled}
                  disabled={disabled}
                  onCheckedChange={(v) => toggle(f.id, v === true)}
                  className="border-white/30 data-[state=checked]:border-brand data-[state=checked]:bg-brand data-[state=checked]:text-brand-ink focus-visible:ring-brand/50"
                />
                {f.label}
              </label>
            );
          })}
        </div>
      </fieldset>

      <p aria-live="polite" aria-atomic="true" className="sr-only">
        Estimated range {formatBdtK(e.low)} to {formatBdtK(e.high)} taka, about {formatUsd(e.low)} to{' '}
        {formatUsd(e.high)}, {e.weeks[0]} to {e.weeks[1]} weeks, team: {e.team.join(', ')}.
      </p>
      <div aria-hidden className="mt-6 border-t border-white/10 pt-5">
        <span className={cn(label, 'block text-brand')}>Estimated range</span>
        <span className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-heading text-3xl font-medium tabular-nums text-white sm:text-4xl">
            ৳<AnimatedNumber value={e.low} format={formatBdtK} /> –{' '}
            <AnimatedNumber value={e.high} format={formatBdtK} />
          </span>
          <span className="text-sm tabular-nums text-body/70">
            ≈ {formatUsd(e.low)} – {formatUsd(e.high).replace('$', '')}
          </span>
        </span>
        {/* Where the range sits on a ৳0 to ৳800k scale */}
        <span className="relative mt-4 block h-1.5 overflow-hidden rounded-full bg-white/10">
          <span
            className="absolute inset-y-0 rounded-full bg-brand transition-[left,width] duration-500 ease-out motion-reduce:transition-none"
            style={{
              left: `${lowPct}%`,
              width: `${Math.max(2, highPct - lowPct)}%`,
            }}
          />
        </span>
        <span className="mt-1.5 flex justify-between text-[11px] tabular-nums text-body/60">
          <span>৳0 · Small</span>
          <span>৳400k</span>
          <span>৳800k+ · Large</span>
        </span>
        <span className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
          <span className="flex flex-col gap-1">
            <span className="text-xs text-body/70">Timeline</span>
            <span className="text-sm font-medium tabular-nums text-white">
              <AnimatedNumber value={e.weeks[0]} format={(n) => String(Math.round(n))} /> to{' '}
              <AnimatedNumber value={e.weeks[1]} format={(n) => String(Math.round(n))} /> weeks
            </span>
          </span>
          <span className="flex flex-col gap-1">
            <span className="text-xs text-body/70">Team</span>
            <span className="flex flex-wrap gap-1.5">
              {e.team.map((m) => (
                <span
                  key={m}
                  className="rounded-md bg-white/8 px-2 py-0.5 text-xs text-white motion-safe:animate-fade-up"
                >
                  {m}
                </span>
              ))}
            </span>
          </span>
        </span>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button asChild variant="brand" size="lg" className="group h-11 px-5">
          <Link href={`/contact?${params.toString()}`}>
            Send this scope
            <ArrowRight className="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
          </Link>
        </Button>
        <Link
          href="/contact"
          className="rounded-sm text-sm font-medium text-white transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
        >
          Talk it through
        </Link>
      </div>
    </section>
  );
}
