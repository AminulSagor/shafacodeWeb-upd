import Link from 'next/link';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

const base =
  'inline-flex h-14 items-center justify-center whitespace-nowrap rounded-full px-6 text-sm font-semibold sm:h-16.5 sm:px-10 sm:text-base uppercase tracking-wider transition-[transform,box-shadow,background-color,border-color] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-safe:hover:-translate-y-0.5 active:translate-y-0';

const variants = {
  // Figma: lime pill with a soft lime glow.
  primary: 'bg-brand text-brand-ink shadow-lg shadow-brand/20 hover:shadow-xl hover:shadow-brand/35',
  // Figma: hairline outline pill.
  outline: 'border border-white/20 text-white hover:border-brand/50 hover:bg-white/5',
};

type Props = ComponentProps<typeof Link> & { variant?: keyof typeof variants };

/** Rounded uppercase call-to-action used by the Services hero and CTA. */
export function PillLink({ variant = 'primary', className, ...props }: Props) {
  return <Link className={cn(base, variants[variant], className)} {...props} />;
}
