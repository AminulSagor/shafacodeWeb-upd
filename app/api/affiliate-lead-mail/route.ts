import { NextResponse } from 'next/server';
import * as z from 'zod';
import { db } from '@/db/firebase-admin';
import sendMail from '@/lib/send-mail';
import { site } from '@/data/site';

export const runtime = 'nodejs';

/**
 * Partner (affiliate) lead from /affiliate. Stores the lead in Firestore and
 * mails the team when SMTP is configured. Succeeds if at least one of the two
 * worked, so a missing mail setup never loses a lead.
 */

const leadSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.email().max(200),
  phone: z.string().trim().max(30).optional().default(''),
  message: z.string().trim().max(4000).optional().default(''),
  // Honeypot: hidden field that people never fill.
  website: z.string().optional().default(''),
});

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const oneLine = (value: string) => value.replace(/[\r\n]+/g, ' ').trim();

const mailConfigured = () =>
  Boolean(process.env.ZOHO_HOST && process.env.ZOHO_USER && process.env.ZOHO_PASS);

// Small per-instance limiter against bursts from one client.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();
const isRateLimited = (ip: string) => {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
};

const fail = (status: number, error: string) =>
  NextResponse.json({ ok: false, error }, { status });

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return fail(400, 'Invalid request.');
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return fail(400, 'Please check your name and email and try again.');
  }
  const v = parsed.data;

  // Bots get a normal looking success and nothing is stored or sent.
  if (v.website) return NextResponse.json({ ok: true });

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (isRateLimited(ip)) {
    return fail(429, 'Too many requests. Please try again in a few minutes.');
  }

  let saved = false;
  try {
    await db.collection('affiliate-leads').add({
      fullName: v.fullName,
      email: v.email,
      phone: v.phone,
      message: v.message,
      createdAt: new Date().toISOString(),
    });
    saved = true;
  } catch (error) {
    console.error('Affiliate lead save error:', error);
  }

  let mailed = false;
  if (mailConfigured()) {
    try {
      const rows: [string, string][] = [
        ['Name', v.fullName],
        ['Email', v.email],
        ...(v.phone ? ([['Phone', v.phone]] as [string, string][]) : []),
      ];
      const html = `
        <h2>New Affiliate Lead</h2>
        ${rows
          .map(([k, val]) => `<p><strong>${k}:</strong> ${escapeHtml(val)}</p>`)
          .join('')}
        <p><strong>Message:</strong><br>${
          v.message ? escapeHtml(v.message).replace(/\r?\n/g, '<br/>') : 'No message'
        }</p>`;
      await sendMail({
        subject: `New Affiliate Lead From ${oneLine(v.fullName)}`,
        html,
      });
      mailed = true;
    } catch (error) {
      console.error('Affiliate lead mail error:', error);
    }
  } else {
    console.warn('Affiliate lead: mail is not configured (ZOHO_* env missing).');
  }

  if (!saved && !mailed) {
    return fail(
      503,
      `We could not submit your details right now. Please try again later or email us at ${site.email}.`
    );
  }
  return NextResponse.json({ ok: true });
}
