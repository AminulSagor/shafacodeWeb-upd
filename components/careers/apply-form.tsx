'use client';

import { useId, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useForm, useWatch } from 'react-hook-form';
import * as z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import { AlertCircle, CheckCircle2, FileText, Loader2, X } from 'lucide-react';
import { supabase } from '@/lib/supabase-client';
import createApply from '@/actions/apply/create-apply';

const MAX_MB = 5;
const ACCEPTED = {
  'application/pdf': 'pdf',
  'application/msword': 'doc',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
} as const;
const ACCEPT_ATTR = '.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document';

const fileExt = (name: string) => name.split('.').pop()?.toLowerCase() ?? '';
const isAcceptedFile = (f: File) =>
  f.type in ACCEPTED || ['pdf', 'doc', 'docx'].includes(fileExt(f.name));

/** Adds https:// to bare links like "linkedin.com/in/jane". */
const normalizeUrl = (v: string) => {
  const t = v.trim();
  if (!t) return '';
  return /^https?:\/\//i.test(t) ? t : `https://${t}`;
};

const optionalLink = z
  .string()
  .trim()
  .max(300, 'Link is too long')
  .refine(
    (v) => v === '' || /^[^\s]+\.[^\s]+$/.test(v.replace(/^https?:\/\//i, '')),
    'Enter a valid link'
  );

const applySchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name').max(100, 'Name is too long'),
  email: z.email('Enter a valid email address'),
  phone: z
    .string()
    .trim()
    .max(30, 'Phone number is too long')
    .refine((v) => v === '' || /^\+?[\d\s()-]{7,}$/.test(v), 'Enter a valid phone number'),
  location: z.string().trim().max(100, 'Location is too long'),
  portfolioUrl: optionalLink,
  linkedinUrl: optionalLink,
  githubUrl: optionalLink,
  experience: z.string().min(1, 'Please select your experience'),
  expertise: z.string().trim().max(120, 'Too long'),
  message: z.string().trim().max(4000, 'Please keep it under 4000 characters'),
  resume: z
    .instanceof(File, { message: 'Please attach your CV' })
    .refine(isAcceptedFile, 'CV must be a PDF, DOC or DOCX file')
    .refine((f) => f.size <= MAX_MB * 1024 * 1024, `CV must be ${MAX_MB} MB or smaller`)
    .refine((f) => f.size > 0, 'This file is empty'),
  website: z.string().optional(),
});

type ApplyFormValues = z.infer<typeof applySchema>;

const experienceOptions = ['Less than 1 year', '1 to 3 years', '3 to 5 years', '5+ years'];

const inputCls =
  'w-full rounded-xl border border-white/10 bg-white/10 px-4.25 py-3.5 text-base text-white placeholder:text-white/35 transition-[border-color,box-shadow,background-color] duration-200 hover:border-white/20 focus-visible:border-brand focus-visible:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 aria-invalid:border-red-400/70 disabled:opacity-60';
const labelCls = 'text-sm font-medium leading-3.5 tracking-wide text-body';

const withTimeout = <T,>(p: Promise<T>, ms: number) =>
  Promise.race<T>([
    p,
    new Promise<T>((_, reject) => setTimeout(() => reject(new Error('timeout')), ms)),
  ]);

/** Uploads the CV to the public Supabase bucket and returns its URL. */
const uploadResume = async (file: File): Promise<string> => {
  const ext = fileExt(file.name) || ACCEPTED[file.type as keyof typeof ACCEPTED] || 'pdf';
  const base = file.name
    .replace(/\.[^.]+$/, '')
    .normalize('NFKD')
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'cv';
  const path = `${Date.now()}-${base}.${ext}`;
  const { error } = await withTimeout(
    supabase.storage.from('shafacode').upload(path, file, {
      contentType: file.type || undefined,
      upsert: false,
    }),
    45_000
  );
  if (error) throw error;
  return supabase.storage.from('shafacode').getPublicUrl(path).data.publicUrl;
};

type Props = { slug: string; jobTitle: string };

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="border-b border-white/10 pb-2 font-sans text-lg font-bold leading-7 text-white">
    {children}
  </h2>
);

const ApplyForm = ({ slug, jobTitle }: Props) => {
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const fileInput = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'saving' | 'done'>('idle');
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    control,
    reset,
    formState: { errors },
  } = useForm<ApplyFormValues>({
    resolver: zodResolver(applySchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      portfolioUrl: '',
      linkedinUrl: '',
      githubUrl: '',
      experience: '',
      expertise: '',
      message: '',
      website: '',
    },
  });

  const resume = useWatch({ control, name: 'resume' });
  const busy = status === 'uploading' || status === 'saving';

  const pickFile = (file?: File | null) => {
    if (!file) return;
    // Reject bad files right away and keep the drop zone visible.
    const problem = !isAcceptedFile(file)
      ? 'CV must be a PDF, DOC or DOCX file'
      : file.size > MAX_MB * 1024 * 1024
        ? `CV must be ${MAX_MB} MB or smaller`
        : file.size === 0
          ? 'This file is empty'
          : null;
    if (problem) {
      if (fileInput.current) fileInput.current.value = '';
      setError('resume', { type: 'validate', message: problem });
      return;
    }
    setValue('resume', file, { shouldValidate: true, shouldDirty: true });
  };
  const clearFile = () => {
    setValue('resume', undefined as unknown as File, { shouldValidate: false });
    if (fileInput.current) fileInput.current.value = '';
  };

  const onSubmit = async (values: ApplyFormValues) => {
    setFormError(null);

    // Honeypot filled: behave as if it worked, send nothing.
    if (values.website) {
      setStatus('done');
      return;
    }

    let resumeUrl: string;
    try {
      setStatus('uploading');
      resumeUrl = await uploadResume(values.resume);
    } catch (err) {
      console.error('CV upload failed:', err);
      const msg =
        'We could not upload your CV right now. Please check your connection and try again in a moment.';
      setFormError(msg);
      toast.error('CV upload failed');
      setStatus('idle');
      return;
    }

    try {
      setStatus('saving');
      const res = await createApply({
        slug,
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        location: values.location,
        portfolioUrl: normalizeUrl(values.portfolioUrl),
        linkedinUrl: normalizeUrl(values.linkedinUrl),
        githubUrl: normalizeUrl(values.githubUrl),
        experience: values.experience,
        expertise: values.expertise,
        message: values.message,
        resumeUrl,
        resumeName: values.resume.name,
        website: values.website,
      });
      if (!res.success) {
        setFormError(res.error);
        toast.error('Application not sent');
        setStatus('idle');
        return;
      }
      toast.success('Application submitted');
      reset();
      setStatus('done');
    } catch (err) {
      console.error('Application submit failed:', err);
      setFormError('Something went wrong while sending your application. Please try again.');
      toast.error('Application not sent');
      setStatus('idle');
    }
  };

  if (status === 'done') {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-5 rounded-xl border border-brand/20 bg-surface/60 px-6 py-16 text-center backdrop-blur-md sm:px-10"
      >
        <span className="grid size-16 place-items-center rounded-full border border-brand/30 bg-panel text-brand shadow-brand-glow">
          <CheckCircle2 className="size-8" aria-hidden />
        </span>
        <h2 className="text-3xl font-medium">Application received</h2>
        <p className="max-w-md text-base leading-7 text-body">
          Thank you for applying for <span className="text-white">{jobTitle}</span>.
          Our team reviews every application and will get back to you by email.
        </p>
        <Link
          href="/careers#open-positions"
          className="mt-2 inline-flex items-center rounded-full border border-brand px-6 py-3 text-sm font-semibold uppercase tracking-wider text-brand transition-colors hover:bg-brand hover:text-brand-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          See other roles
        </Link>
      </div>
    );
  }

  const err = (name: keyof ApplyFormValues) => {
    const e = errors[name];
    return e?.message ? (
      <p id={id(`${name}-err`)} role="alert" className="text-sm text-red-400">
        {String(e.message)}
      </p>
    ) : null;
  };
  const a11y = (name: keyof ApplyFormValues) => ({
    id: id(name),
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? id(`${name}-err`) : undefined,
    disabled: busy,
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      aria-busy={busy}
      className="flex flex-col gap-8 rounded-xl border border-white/5 bg-surface/60 p-6 backdrop-blur-md sm:p-10"
    >
      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden className="sr-only">
        <label htmlFor={id('website')}>Website</label>
        <input id={id('website')} type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <fieldset className="flex flex-col gap-4">
        <SectionTitle>Personal Information</SectionTitle>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor={id('fullName')} className={labelCls}>
              Full Name <span className="text-brand">*</span>
            </label>
            <input {...a11y('fullName')} {...register('fullName')} autoComplete="name" placeholder="Jane Doe" className={inputCls} />
            {err('fullName')}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor={id('email')} className={labelCls}>
              Email Address <span className="text-brand">*</span>
            </label>
            <input {...a11y('email')} {...register('email')} type="email" autoComplete="email" placeholder="jane@example.com" className={inputCls} />
            {err('email')}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor={id('phone')} className={labelCls}>Phone Number</label>
            <input {...a11y('phone')} {...register('phone')} type="tel" autoComplete="tel" placeholder="+880 1XXX-XXXXXX" className={inputCls} />
            {err('phone')}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor={id('location')} className={labelCls}>Location</label>
            <input {...a11y('location')} {...register('location')} autoComplete="address-level2" placeholder="City, Country" className={inputCls} />
            {err('location')}
          </div>
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-4">
        <SectionTitle>Professional Links</SectionTitle>
        <div className="grid gap-6 sm:grid-cols-3">
          {(
            [
              ['portfolioUrl', 'Portfolio URL', '/careers/link-portfolio.svg', 13.333, 13.333, 'https://...'],
              ['linkedinUrl', 'LinkedIn', '/careers/link-linkedin.svg', 13.333, 12.667, 'linkedin.com/in/...'],
              ['githubUrl', 'GitHub', '/careers/link-github.svg', 13, 8, 'github.com/...'],
            ] as const
          ).map(([name, label, icon, w, h, ph]) => (
            <div key={name} className="flex flex-col gap-2">
              <label htmlFor={id(name)} className={`flex items-center gap-2 ${labelCls}`}>
                <Image src={icon} alt="" width={w} height={h} />
                {label}
              </label>
              <input {...a11y(name)} {...register(name)} type="text" inputMode="url" autoComplete="url" placeholder={ph} className={inputCls} />
              {err(name)}
            </div>
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-4">
        <SectionTitle>Experience &amp; Context</SectionTitle>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor={id('experience')} className={labelCls}>
              Years of Experience <span className="text-brand">*</span>
            </label>
            <div className="relative">
              <select
                {...a11y('experience')}
                {...register('experience')}
                className={`${inputCls} appearance-none rounded-md bg-black/20 pr-11 text-zinc-200`}
              >
                <option value="" disabled>
                  Select range...
                </option>
                {experienceOptions.map((o) => (
                  <option key={o} value={o} className="bg-panel">
                    {o}
                  </option>
                ))}
              </select>
              <Image
                src="/careers/select-chevron.svg"
                alt=""
                width={24}
                height={24}
                className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
              />
            </div>
            {err('experience')}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor={id('expertise')} className={labelCls}>Primary Skill or Framework</label>
            <input {...a11y('expertise')} {...register('expertise')} placeholder="e.g. React, Figma, Node.js..." className={inputCls} />
            {err('expertise')}
          </div>
        </div>
        <div className="flex flex-col gap-2 pt-2">
          <label htmlFor={id('message')} className={labelCls}>Why ShafaCode? (Optional)</label>
          <textarea
            {...a11y('message')}
            {...register('message')}
            rows={4}
            placeholder="Tell us what draws you to our team and this role..."
            className={`${inputCls} min-h-28 resize-y rounded-md bg-black/20`}
          />
          {err('message')}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-4">
        <SectionTitle>
          <span id={id('resume-label')}>
            Resume / CV <span className="text-brand">*</span>
          </span>
        </SectionTitle>
        {resume instanceof File ? (
          <div className="flex items-center gap-4 rounded-xl border border-brand/30 bg-black/20 p-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white/10 text-brand">
              <FileText className="size-5" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-base font-medium text-white">{resume.name}</p>
              <p className="text-sm text-body/70">{(resume.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
            <button
              type="button"
              onClick={clearFile}
              disabled={busy}
              aria-label="Remove file"
              className="grid size-9 place-items-center rounded-full text-body transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:opacity-50"
            >
              <X className="size-4" aria-hidden />
            </button>
          </div>
        ) : (
          <label
            htmlFor={id('resume')}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              pickFile(e.dataTransfer.files?.[0]);
            }}
            className={`group flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-8 text-center transition-colors duration-300 focus-within:border-brand/60 hover:border-brand/50 hover:bg-black/30 ${
              dragging
                ? 'border-brand bg-brand/5'
                : errors.resume
                  ? 'border-red-400/60 bg-black/20'
                  : 'border-white/20 bg-black/20'
            }`}
          >
            <span className="grid size-12 place-items-center rounded-full bg-white/10 transition-transform duration-300 motion-safe:group-hover:-translate-y-1">
              <Image src="/careers/upload-file.svg" alt="" width={16} height={20} />
            </span>
            <span className="flex flex-col gap-1">
              <span className="text-base font-medium text-white">Drag &amp; drop your file here</span>
              <span className="text-sm font-medium tracking-wide text-body/70">
                or click to browse from your computer
              </span>
            </span>
            <span className="pt-2 text-sm font-medium tracking-wide text-white/40">
              Accepted formats: PDF, DOC, DOCX (Max {MAX_MB}MB)
            </span>
            <input
              ref={fileInput}
              id={id('resume')}
              type="file"
              accept={ACCEPT_ATTR}
              disabled={busy}
              aria-labelledby={id('resume-label')}
              aria-invalid={errors.resume ? true : undefined}
              aria-describedby={errors.resume ? id('resume-err') : undefined}
              className="sr-only"
              onChange={(e) => pickFile(e.target.files?.[0])}
            />
          </label>
        )}
        {err('resume')}
      </fieldset>

      {formError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm leading-6 text-red-200"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
          {formError}
        </div>
      )}

      <div className="flex justify-end pt-4">
        <button
          type="submit"
          disabled={busy}
          className="group inline-flex w-full items-center justify-center gap-2 rounded bg-brand px-8 py-4 text-base font-bold text-brand-ring shadow-lg shadow-brand/20 transition-[transform,box-shadow,opacity] duration-300 hover:shadow-brand-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:cursor-wait disabled:opacity-70 motion-safe:hover:-translate-y-0.5 sm:w-auto"
        >
          {busy ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              {status === 'uploading' ? 'Uploading CV...' : 'Submitting...'}
            </>
          ) : (
            <>
              Submit Application
              <Image
                src="/careers/submit-arrow.svg"
                alt=""
                width={13.333}
                height={13.333}
                className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
              />
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default ApplyForm;
