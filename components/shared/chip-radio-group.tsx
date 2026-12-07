'use client';

import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

type Option = { value: string; label: string };

/**
 * Single-select chips as native radio buttons: arrow keys move the choice and
 * screen readers announce "radio, 2 of 4". Lime when chosen.
 */
export function ChipRadioGroup({
  name,
  legend,
  options,
  value,
  onChange,
  className,
}: {
  name: string;
  /** Usually sr-only: the chips explain themselves. */
  legend: ReactNode;
  options: readonly Option[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}) {
  return (
    <fieldset className={className}>
      <legend className="sr-only">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const checked = o.value === value;
          return (
            <label key={o.value} className="relative inline-flex cursor-pointer">
              <input
                type="radio"
                name={name}
                value={o.value}
                checked={checked}
                onChange={() => onChange(o.value)}
                className="peer sr-only"
              />
              <span
                className={cn(
                  'rounded-full border px-3.5 py-1.5 text-sm transition-colors duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-brand/60',
                  checked
                    ? 'border-brand bg-brand font-medium text-brand-ink'
                    : 'border-white/15 text-body hover:border-white/30 hover:text-white'
                )}
              >
                {o.label}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
