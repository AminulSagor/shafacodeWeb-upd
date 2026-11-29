'use server';

import * as z from 'zod';
import { db } from '@/db/firebase-admin';
import { getJobBySlug } from '@/actions/jobs/get-job-by-slug';

const optionalText = (max: number) =>
  z.string().trim().max(max).optional().default('');

const optionalUrl = z
  .string()
  .trim()
  .max(300)
  .optional()
  .default('')
  .refine((v) => v === '' || /^https?:\/\/[^\s]+\.[^\s]+$/i.test(v), 'Invalid URL');

const applySchema = z.object({
  slug: z.string().trim().min(1).max(200),
  fullName: z.string().trim().min(2).max(100),
  email: z.email().max(200),
  phone: optionalText(30),
  location: optionalText(100),
  portfolioUrl: optionalUrl,
  linkedinUrl: optionalUrl,
  githubUrl: optionalUrl,
  experience: z.string().trim().min(1).max(40),
  expertise: optionalText(120),
  message: optionalText(4000),
  resumeUrl: z.url().max(1000),
  resumeName: optionalText(200),
  // Honeypot: real users never see or fill this field.
  website: z.string().optional().default(''),
});

export type ApplyPayload = z.input<typeof applySchema>;
export type ApplyResult = { success: true } | { success: false; error: string };

/** Only accept CV links that point at our own Supabase public bucket. */
const isOwnResumeUrl = (url: string) => {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, '');
  return !!base && url.startsWith(`${base}/storage/v1/object/public/shafacode/`);
};

const createApply = async (payload: ApplyPayload): Promise<ApplyResult> => {
  const parsed = applySchema.safeParse(payload);
  if (!parsed.success) {
    return { success: false, error: 'Please check the form fields and try again.' };
  }
  const v = parsed.data;

  // Bots that fill the honeypot get a silent success and nothing is stored.
  if (v.website) return { success: true };

  if (!isOwnResumeUrl(v.resumeUrl)) {
    return { success: false, error: 'Please upload your CV again.' };
  }

  try {
    const job = await getJobBySlug(v.slug);
    if (!job) {
      return { success: false, error: 'This position is no longer open.' };
    }

    // The admin "Job Applications" page renders coverLetter as Markdown and
    // only reads the legacy fields, so extra details are appended there too.
    const details = [
      ['Location', v.location],
      ['Experience', v.experience],
      ['Primary expertise', v.expertise],
      ['Portfolio', v.portfolioUrl],
      ['LinkedIn', v.linkedinUrl],
      ['GitHub', v.githubUrl],
    ]
      .filter(([, value]) => value)
      .map(([label, value]) => `- **${label}:** ${value}`)
      .join('\n');
    const coverLetter = [v.message, details && `---\n\n${details}`]
      .filter(Boolean)
      .join('\n\n');

    await db.collection('apply-jobs').add({
      // Fields read by actions/job-applications/get-applications*.ts
      fullName: v.fullName,
      email: v.email,
      phone: v.phone,
      subject: `Application for ${job.title}`,
      coverLetter,
      resumeUrl: v.resumeUrl,
      isViewed: false,
      slug: v.slug,
      // Extra structured fields for future use
      jobTitle: job.title,
      location: v.location,
      portfolioUrl: v.portfolioUrl,
      linkedinUrl: v.linkedinUrl,
      githubUrl: v.githubUrl,
      experience: v.experience,
      expertise: v.expertise,
      message: v.message,
      resumeName: v.resumeName,
      createdAt: new Date().toISOString(),
    });
    return { success: true };
  } catch (error) {
    console.error('Error creating job application:', error);
    return {
      success: false,
      error: 'We could not save your application right now. Please try again later.',
    };
  }
};

export default createApply;
