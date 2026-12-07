'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import { CircleAlert, CircleCheck, LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  budgetOptions,
  getPackage,
  projectTypeOptions,
  type PackageId,
} from '@/data/packages';
import { mailto, site } from '@/data/site';
import AttachmentDropzone from './attachment-dropzone';
import { contactSchema, type ContactValues } from './contact-schema';

type Props = {
  initialPackage?: PackageId;
  /** Defaults from the instant estimate ("Send this scope"). */
  initialScope?: Pick<ContactValues, 'projectType' | 'budget' | 'description'>;
};

type Status =
  | { state: 'idle' }
  | { state: 'success'; name: string }
  | { state: 'error'; message: string };

const fieldClass =
  'w-full rounded-xl border border-white/10 bg-white/14 px-4 text-base text-white outline-none transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-body/40 hover:border-white/20 focus-visible:border-brand/60 focus-visible:ring-2 focus-visible:ring-brand/25 aria-invalid:border-red-400/70 disabled:opacity-60';

const labelClass = 'text-sm font-medium leading-3.5 tracking-wider text-zinc-200';

type FieldProps = {
  id: string;
  label: string;
  /** Adds the * mark; pair it with `required` on the control. */
  required?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
};

const Field = ({ id, label, required, error, className, children }: FieldProps) => (
  <div className={cn('flex flex-col gap-2', className)}>
    <label htmlFor={id} className={labelClass}>
      {label}
      {required && (
        <span aria-hidden className="ml-1 text-brand">
          *
        </span>
      )}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} className="text-sm leading-5 text-red-300">
        {error}
      </p>
    )}
  </div>
);

/** Figma: Contact Page > Project Intake Form (1:1059). */
const ContactForm = ({ initialPackage, initialScope }: Props) => {
  const uid = useId();
  const pkg = getPackage(initialPackage);
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<Status>({ state: 'idle' });
  const successRef = useRef<HTMLDivElement>(null);

  // The form collapses into the success panel: bring it into view and focus.
  useEffect(() => {
    if (status.state !== 'success' || !successRef.current) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    successRef.current.focus({ preventScroll: true });
    successRef.current.scrollIntoView({
      behavior: reduce ? 'auto' : 'smooth',
      block: 'center',
    });
  }, [status.state]);

  const defaultValues: ContactValues = {
    name: '',
    email: '',
    phone: '',
    company: '',
    projectType: pkg?.projectType ?? initialScope?.projectType ?? '',
    budget: pkg?.budget ?? initialScope?.budget ?? '',
    description: initialScope?.description ?? '',
    package: pkg?.id ?? '',
    website: '',
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues,
    mode: 'onTouched',
  });

  const id = (name: string) => `${uid}-${name}`;
  const a11y = (name: keyof ContactValues, required = true) => ({
    id: id(name),
    required,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${id(name)}-error` : undefined,
  });

  const onSubmit = async (values: ContactValues) => {
    setStatus({ state: 'idle' });

    const body = new FormData();
    for (const [key, value] of Object.entries(values)) body.append(key, value);
    for (const file of files) body.append('attachments', file);

    try {
      const res = await fetch('/api/contact-mail', { method: 'POST', body });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!res.ok || !data?.ok) {
        const message =
          res.status === 413
            ? 'Your attachments are too large to upload. Please send smaller files or share a link in the description.'
            : (data?.error ?? 'We could not send your request right now.');
        setStatus({ state: 'error', message });
        toast.error('Your request was not sent.');
        return;
      }

      setStatus({ state: 'success', name: values.name.split(' ')[0] });
      toast.success('Request sent. We will get back to you soon.');
      reset({ ...defaultValues, projectType: '', budget: '', description: '', package: '' });
      setFiles([]);
    } catch {
      setStatus({
        state: 'error',
        message: 'We could not reach the server. Please check your connection.',
      });
      toast.error('Your request was not sent.');
    }
  };

  if (status.state === 'success') {
    return (
      <div
        ref={successRef}
        role="status"
        tabIndex={-1}
        className="flex min-h-120 outline-none flex-col items-center justify-center rounded-xl border border-brand/30 bg-surface px-6 py-16 text-center shadow-2xl sm:px-10"
      >
        <span className="flex size-16 items-center justify-center rounded-full border border-brand/30 bg-brand/10 motion-safe:animate-float">
          <CircleCheck className="size-8 text-brand" aria-hidden />
        </span>
        <h2 className="mt-6 text-2xl font-semibold text-white sm:text-3xl">
          Thanks, {status.name}. Your request is in.
        </h2>
        <p className="mt-3 max-w-md text-base leading-6 text-body">
          Our team typically responds within{' '}
          <span className="font-medium text-brand">12 hours</span> during business
          days. Keep an eye on your inbox and WhatsApp.
        </p>
        <Button
          type="button"
          variant="outline-dark"
          size="xl"
          className="mt-8"
          onClick={() => setStatus({ state: 'idle' })}
        >
          Send another request
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-busy={isSubmitting}
      className="relative flex flex-col gap-8 rounded-xl border border-white/10 bg-surface p-6 shadow-2xl sm:p-10"
    >
      <h2 className="sr-only">Project details</h2>
      <p className="-mb-4 text-sm text-body">
        Fields marked <span className="text-brand">*</span> are required.
      </p>

      {pkg && (
        <p className="-mb-2 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-brand/30 bg-brand/5 px-4 py-3 text-sm text-body">
          <span>
            Package: <span className="font-medium text-white">{pkg.name}</span> (from{' '}
            {pkg.price})
          </span>
          <Link
            href="/packages"
            className="rounded text-brand underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            Change
          </Link>
        </p>
      )}

      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor={id('website')}>Leave this field empty</label>
        <input
          id={id('website')}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('website')}
        />
      </div>
      <input type="hidden" {...register('package')} />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={id('name')} label="Full Name" required error={errors.name?.message}>
          <input
            {...register('name')}
            {...a11y('name')}
            type="text"
            autoComplete="name"
            placeholder="John Doe"
            disabled={isSubmitting}
            className={cn(fieldClass, 'h-12.25')}
          />
        </Field>
        <Field id={id('email')} label="Email Address" required error={errors.email?.message}>
          <input
            {...register('email')}
            {...a11y('email')}
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="john@company.com"
            disabled={isSubmitting}
            className={cn(fieldClass, 'h-12.25')}
          />
        </Field>
        <Field id={id('phone')} label="Phone / WhatsApp" required error={errors.phone?.message}>
          <input
            {...register('phone')}
            {...a11y('phone')}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+880 1XXX-XXXXXX"
            disabled={isSubmitting}
            className={cn(fieldClass, 'h-12.25')}
          />
        </Field>
        <Field id={id('company')} label="Company Name (optional)" error={errors.company?.message}>
          <input
            {...register('company')}
            {...a11y('company', false)}
            type="text"
            autoComplete="organization"
            placeholder="Your company"
            disabled={isSubmitting}
            className={cn(fieldClass, 'h-12.25')}
          />
        </Field>
      </div>

      <hr className="border-white/10" />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={id('projectType')} label="Project Type" required error={errors.projectType?.message}>
          <div className="relative">
            <select
              {...register('projectType')}
              {...a11y('projectType')}
              disabled={isSubmitting}
              className={cn(fieldClass, 'h-12.5 cursor-pointer appearance-none pr-10')}
            >
              <option value="" disabled className="bg-panel">
                Select type
              </option>
              {projectTypeOptions.map((o) => (
                <option key={o.value} value={o.value} className="bg-panel">
                  {o.label}
                </option>
              ))}
            </select>
            <Image
              src="/contact/chevron-down.svg"
              alt=""
              width={24}
              height={24}
              className="pointer-events-none absolute right-2.25 top-1/2 -translate-y-1/2"
            />
          </div>
        </Field>
        <Field id={id('budget')} label="Budget Range" required error={errors.budget?.message}>
          <div className="relative">
            <select
              {...register('budget')}
              {...a11y('budget')}
              disabled={isSubmitting}
              className={cn(fieldClass, 'h-12.5 cursor-pointer appearance-none pr-10')}
            >
              <option value="" disabled className="bg-panel">
                Select range
              </option>
              {budgetOptions.map((o) => (
                <option key={o.value} value={o.value} className="bg-panel">
                  {o.label}
                </option>
              ))}
            </select>
            <Image
              src="/contact/chevron-down.svg"
              alt=""
              width={24}
              height={24}
              className="pointer-events-none absolute right-2.25 top-1/2 -translate-y-1/2"
            />
          </div>
        </Field>
      </div>

      <Field
        id={id('description')}
        label="Project Description"
        required
        error={errors.description?.message}
      >
        <textarea
          {...register('description')}
          {...a11y('description')}
          rows={4}
          placeholder="Tell us about the core features, target audience, and main objectives..."
          disabled={isSubmitting}
          className={cn(fieldClass, 'min-h-30.5 resize-y py-3 leading-6')}
        />
      </Field>

      <AttachmentDropzone files={files} onChange={setFiles} disabled={isSubmitting} />

      <div className="flex flex-col gap-4 pt-4">
        {status.state === 'error' && (
          <div
            role="alert"
            className="flex gap-3 rounded-xl border border-red-400/30 bg-red-500/10 p-4 text-sm leading-6 text-red-100"
          >
            <CircleAlert className="mt-0.5 size-5 shrink-0 text-red-300" aria-hidden />
            <p>
              {status.message} Your details are still here, so you can try again, or
              reach us directly at{' '}
              <a
                href={mailto()}
                className="font-medium text-white underline underline-offset-4 hover:text-brand"
              >
                {site.email}
              </a>{' '}
              or on{' '}
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white underline underline-offset-4 hover:text-brand"
              >
                WhatsApp
              </a>
              .
            </p>
          </div>
        )}

        <Button
          type="submit"
          variant="brand"
          size="xl"
          disabled={isSubmitting}
          className="group w-full"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle className="animate-spin motion-reduce:animate-none" aria-hidden />
              Sending...
            </>
          ) : (
            <>
              Request Project Estimate
              <Image
                src="/contact/arrow-right.svg"
                alt=""
                width={17}
                height={17}
                className="transition-transform duration-300 ease-out-expo motion-safe:group-hover:translate-x-1"
              />
            </>
          )}
        </Button>
      </div>
    </form>
  );
};

export default ContactForm;
