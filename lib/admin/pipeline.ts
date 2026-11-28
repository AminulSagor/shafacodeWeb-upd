import 'server-only';

import { cache } from 'react';
import type { DocumentData } from 'firebase-admin/firestore';

import { requireAdmin } from '@/lib/auth';
import { demoApplications, demoInquiries, demoLeads } from './demo';
import { safeHttpUrl } from '@/lib/safe-url';
import { db, demoMode, iso, live, str, strs } from './source';
import {
  applicationStages,
  inquiryStatuses,
  leadStatuses,
  type AffiliateLead,
  type Application,
  type ApplicationStage,
  type Inquiry,
  type InquiryStatus,
  type LeadStatus,
} from './types';

const pick = <T extends string>(allowed: readonly T[], v: unknown, fallback: T): T =>
  allowed.includes(v as T) ? (v as T) : fallback;

/** File name from a URL for display; never throws on bad escapes. */
function fileLabel(url: string) {
  const raw = url.split('/').pop()?.split('?')[0] || 'Attachment';
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

const byNewest = <T extends { createdAt: string }>(a: T, b: T) => b.createdAt.localeCompare(a.createdAt);

function toInquiry(id: string, d: DocumentData): Inquiry {
  const names = Array.isArray(d.attachmentNames) ? d.attachmentNames : [];
  const paths = strs(d.attachmentPaths).map((path, i) => ({ label: str(names[i]).trim() || path.split('/').pop() || 'Attachment', path }));
  const urls = [...strs(d.attachmentUrls), str(d.fileUrl)]
    .map(safeHttpUrl)
    .filter((u): u is string => !!u)
    .map((url) => ({ label: fileLabel(url), url }));
  return {
    id,
    fullName: str(d.fullName) || str(d.name) || 'Unknown',
    email: str(d.email),
    phone: str(d.phone),
    company: str(d.company),
    projectType: str(d.projectType) || str(d.service) || 'other',
    budgetRange: str(d.budgetRange) || str(d.budget),
    timeline: str(d.timeline),
    message: str(d.message),
    attachments: [...paths, ...urls],
    source: str(d.source) || 'contact-page',
    estimate: typeof d.estimate === 'string' ? d.estimate : '',
    status: pick(inquiryStatuses, d.status, 'new'),
    createdAt: iso(d.createdAt) || iso(d.date),
    contactedAt: iso(d.contactedAt),
  };
}

function toLead(id: string, d: DocumentData): AffiliateLead {
  const path = str(d.filePath);
  const url = safeHttpUrl(str(d.fileUrl)) ?? '';
  return {
    id,
    fullName: str(d.fullName) || str(d.name) || 'Unknown',
    email: str(d.email),
    phone: str(d.phone),
    message: str(d.message),
    file: path || url ? { path: path || undefined, url: url || undefined } : undefined,
    referredProject: str(d.referredProject),
    estValue: typeof d.estValue === 'number' && d.estValue > 0 ? d.estValue : null,
    partnerType: str(d.partnerType),
    // Older statuses from the first admin map onto the referral stages.
    status: pick(leadStatuses, ({ contacted: 'discussion', active: 'won', closed: 'lost' } as Record<string, string>)[str(d.status)] ?? d.status, 'new'),
    createdAt: iso(d.createdAt),
  };
}

function toApplication(id: string, d: DocumentData): Application {
  const path = str(d.resumePath);
  const url = safeHttpUrl(str(d.resumeUrl) || str(d.resume) || str(d.fileUrl)) ?? '';
  return {
    id,
    jobSlug: str(d.jobSlug) || str(d.slug),
    jobTitle: str(d.jobTitle) || str(d.subject).replace(/^Application for /, '') || 'Unknown role',
    fullName: str(d.fullName) || str(d.name) || 'Unknown',
    email: str(d.email),
    phone: str(d.phone),
    location: str(d.location),
    portfolioUrl: safeHttpUrl(str(d.portfolioUrl) || str(d.portfolio)) ?? '',
    linkedinUrl: safeHttpUrl(str(d.linkedinUrl)) ?? '',
    githubUrl: safeHttpUrl(str(d.githubUrl)) ?? '',
    experienceRange: str(d.experienceRange) || str(d.experience),
    primaryFramework: str(d.primaryFramework),
    whyUs: str(d.whyUs) || str(d.coverLetter),
    resume: path || url ? { path: path || undefined, url: url || undefined } : undefined,
    stage: pick(applicationStages, d.stage, 'new'),
    stageDates: Object.fromEntries(
      applicationStages.map((s) => [s, iso(d.stageDates?.[s])] as const).filter(([, v]) => v)
    ) as Application['stageDates'],
    interviewAt: iso(d.interviewAt),
    isViewed: d.isViewed === true,
    createdAt: iso(d.createdAt) || iso(d.date),
  };
}

async function readAll<T>(collection: string, map: (id: string, d: DocumentData) => T) {
  const snap = await db().collection(collection).get();
  return snap.docs.map((doc) => map(doc.id, doc.data()));
}

/** Every inquiry, newest first. Loaded once per request. */
export const listInquiries = cache(async (): Promise<Inquiry[]> => {
  await requireAdmin();
  if (demoMode()) return [...demoInquiries].sort(byNewest);
  if (!live()) return [];
  return (await readAll('contact', toInquiry)).sort(byNewest);
});

export const listLeads = cache(async (): Promise<AffiliateLead[]> => {
  await requireAdmin();
  if (demoMode()) return [...demoLeads].sort(byNewest);
  if (!live()) return [];
  return (await readAll('affiliate-leads', toLead)).sort(byNewest);
});

export const listApplications = cache(async (): Promise<Application[]> => {
  await requireAdmin();
  if (demoMode()) return [...demoApplications].sort(byNewest);
  if (!live()) return [];
  return (await readAll('apply-jobs', toApplication)).sort(byNewest);
});

export async function getInquiry(id: string) {
  return (await listInquiries()).find((i) => i.id === id) ?? null;
}
export async function getLead(id: string) {
  return (await listLeads()).find((l) => l.id === id) ?? null;
}
export async function getApplication(id: string) {
  return (await listApplications()).find((a) => a.id === id) ?? null;
}

/**
 * Sidebar badges: items that still need a first look. Runs on every admin
 * page, so it reads only the status fields (legacy docs without a status
 * count as new, like the lists show them).
 */
export async function pipelineCounts() {
  await requireAdmin();
  if (demoMode()) {
    return {
      inquiries: demoInquiries.filter((i) => i.status === 'new').length,
      affiliateLeads: demoLeads.filter((l) => l.status === 'new').length,
      applications: demoApplications.filter((a) => !a.isViewed).length,
    };
  }
  if (!live()) return { inquiries: 0, affiliateLeads: 0, applications: 0 };
  const [inq, leads, apps] = await Promise.all([
    db().collection('contact').select('status').get(),
    db().collection('affiliate-leads').select('status').get(),
    db().collection('apply-jobs').select('isViewed').get(),
  ]);
  const isNew = (s: unknown) => !s || s === 'new';
  return {
    inquiries: inq.docs.filter((d) => isNew(d.get('status'))).length,
    affiliateLeads: leads.docs.filter((d) => isNew(d.get('status'))).length,
    applications: apps.docs.filter((d) => d.get('isViewed') !== true).length,
  };
}

export type { InquiryStatus, LeadStatus, ApplicationStage };

/** Marks an application as seen (called after the detail page renders). */
export async function markViewed(id: string) {
  if (!live()) return;
  try {
    await db().collection('apply-jobs').doc(id).update({ isViewed: true });
  } catch (error) {
    console.error('Mark viewed failed', error);
  }
}
