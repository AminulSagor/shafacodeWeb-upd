import { z } from 'zod';
import { budgetOptions, packages, projectTypeOptions } from '@/data/packages';

/** Shared by the contact form (client) and /api/contact-mail (server). */

export const ATTACHMENT_MAX_FILES = 5;
export const ATTACHMENT_MAX_BYTES = 4 * 1024 * 1024; // Figma says 20MB, but Vercel caps request bodies at 4.5MB
export const ATTACHMENT_ACCEPT =
  '.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.csv,.png,.jpg,.jpeg,.webp,.gif,.fig,.zip';

const projectTypes: string[] = projectTypeOptions.map((o) => o.value);
const budgets: string[] = budgetOptions.map((o) => o.value);
const packageIds: string[] = packages.map((p) => p.id);

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: 'Please enter your name.' })
    .max(100, { message: 'Name is too long.' }),
  email: z
    .string()
    .trim()
    .max(200, { message: 'Email is too long.' })
    .pipe(z.email({ message: 'Please enter a valid email address.' })),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s\-().]{7,20}$/, {
      message: 'Please enter a valid phone or WhatsApp number.',
    }),
  company: z.string().trim().max(120, { message: 'Company name is too long.' }),
  projectType: z
    .string()
    .refine((v) => projectTypes.includes(v), {
      message: 'Please choose a project type.',
    }),
  budget: z
    .string()
    .refine((v) => budgets.includes(v), { message: 'Please choose a budget range.' }),
  description: z
    .string()
    .trim()
    .min(20, { message: 'Please tell us a little more (at least 20 characters).' })
    .max(5000, { message: 'Please keep it under 5000 characters.' }),
  /** Package card the visitor came from (/contact?package=<id>). */
  package: z.string().refine((v) => v === '' || packageIds.includes(v)),
  /**
   * Honeypot: hidden from real visitors. The API answers a filled one with a
   * fake success and sends nothing.
   */
  website: z.string(),
});

export type ContactValues = z.infer<typeof contactSchema>;

export const labelFor = (
  options: { value: string; label: string }[],
  value: string
) => options.find((o) => o.value === value)?.label ?? value;
