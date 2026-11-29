'use client';

import { useId, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import toast from 'react-hot-toast';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

const affiliateFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name')
    .max(100, 'Name is too long'),
  email: z.email('Enter a valid email address'),
  message: z.string().trim().max(4000, 'Please keep it under 4000 characters'),
  website: z.string().optional(),
});

type AffiliateFormType = z.infer<typeof affiliateFormSchema>;

const fieldCls =
  'w-full rounded border border-white/20 bg-surface px-4 text-base text-white placeholder:text-white/30 transition-[border-color,box-shadow] duration-200 hover:border-white/30 focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 aria-invalid:border-red-400/70 disabled:opacity-60';
const labelCls = 'text-sm font-medium leading-3.5 tracking-wide text-zinc-200';

/** Partner signup form (Figma 1:3857). Posts to /api/affiliate-lead-mail. */
const AffiliateLeadForm = () => {
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AffiliateFormType>({
    resolver: zodResolver(affiliateFormSchema),
    mode: 'onTouched',
    defaultValues: { fullName: '', email: '', message: '', website: '' },
  });

  const busy = status === 'sending';

  const onSubmit = async (data: AffiliateFormType) => {
    setFormError(null);
    setStatus('sending');
    try {
      const res = await fetch('/api/affiliate-lead-mail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => null)) as
        | { ok: boolean; error?: string }
        | null;
      if (!res.ok || !json?.ok) {
        setFormError(json?.error || 'We could not submit your details right now. Please try again.');
        toast.error('Not sent');
        setStatus('idle');
        return;
      }
      toast.success('Thanks, we received your details');
      reset();
      setStatus('done');
    } catch {
      setFormError('Network error. Please check your connection and try again.');
      toast.error('Not sent');
      setStatus('idle');
    }
  };

  const err = (name: keyof AffiliateFormType) =>
    errors[name]?.message ? (
      <p id={id(`${name}-err`)} role="alert" className="text-sm text-red-400">
        {String(errors[name]?.message)}
      </p>
    ) : null;
  const a11y = (name: keyof AffiliateFormType) => ({
    id: id(name),
    disabled: busy,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? id(`${name}-err`) : undefined,
  });

  return (
    <div className="rounded-xl border border-white/5 bg-panel/60 px-6 pb-12 pt-10 backdrop-blur-sm sm:px-10 sm:pb-14">
      {status === 'done' ? (
        <div role="status" className="flex flex-col items-center gap-5 py-6 text-center">
          <span className="grid size-16 place-items-center rounded-full border border-brand/30 bg-surface text-brand shadow-brand-glow">
            <CheckCircle2 className="size-8" aria-hidden />
          </span>
          <h2 className="text-3xl font-medium">Welcome aboard</h2>
          <p className="max-w-sm text-base leading-7 text-body">
            Thanks for joining the network. We will email you with how to track
            your referrals and receive your 4–6% commission.
          </p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="text-sm font-medium tracking-wide text-brand underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            Submit another response
          </button>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-2 text-center">
            <h2 className="text-4xl font-medium leading-tight tracking-tight sm:text-5xl sm:leading-14.5">
              Join the Network
            </h2>
            <p className="text-base leading-6 text-body">
              Fill out the form below to become an official partner.
            </p>
          </div>
          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            aria-busy={busy}
            className="mt-8 flex flex-col gap-4"
          >
            <div aria-hidden className="sr-only">
              <label htmlFor={id('website')}>Website</label>
              <input id={id('website')} type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor={id('fullName')} className={labelCls}>Full Name</label>
              <input {...a11y('fullName')} {...register('fullName')} autoComplete="name" className={`${fieldCls} h-12.5`} />
              {err('fullName')}
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor={id('email')} className={labelCls}>Email Address</label>
              <input {...a11y('email')} {...register('email')} type="email" autoComplete="email" className={`${fieldCls} h-12.5`} />
              {err('email')}
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor={id('message')} className={labelCls}>Message (Optional)</label>
              <textarea {...a11y('message')} {...register('message')} rows={4} className={`${fieldCls} min-h-30.5 resize-y py-3`} />
              {err('message')}
            </div>

            {formError && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm leading-6 text-red-200"
              >
                <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
                {formError}
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="inline-flex w-full items-center justify-center gap-2 rounded bg-brand px-8 py-4 text-sm font-medium leading-3.5 tracking-wide text-brand-ink shadow-lg shadow-brand/20 transition-[box-shadow,transform,opacity] duration-300 hover:shadow-brand-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-panel disabled:cursor-wait disabled:opacity-70 motion-safe:hover:-translate-y-0.5"
            >
              {busy ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden />
                  Submitting...
                </>
              ) : (
                'Submit Application'
              )}
            </button>
          </form>
        </>
      )}
    </div>
  );
};

export default AffiliateLeadForm;
