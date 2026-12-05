import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';
import {
  ATTACHMENT_ACCEPT,
  ATTACHMENT_MAX_BYTES,
  ATTACHMENT_MAX_FILES,
  contactSchema,
  labelFor,
  type ContactValues,
} from '@/components/contact/contact-schema';
import { budgetOptions, getPackage, projectTypeOptions } from '@/data/packages';

export const runtime = 'nodejs';

/**
 * Project inquiry from the /contact page. Accepts multipart form data so the
 * visitor can attach files. It mails the team through the Zoho SMTP settings
 * (same env as lib/send-mail.ts, which has no attachment or reply-to support)
 * and keeps a best-effort copy in Firestore.
 */

type ErrorCode =
  | 'invalid'
  | 'too_large'
  | 'rate_limited'
  | 'mail_not_configured'
  | 'send_failed';

const fail = (status: number, code: ErrorCode, error: string, extra?: object) =>
  NextResponse.json({ ok: false, code, error, ...extra }, { status });

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const oneLine = (value: string) => value.replace(/[\r\n]+/g, ' ').trim();

// Small per-instance limiter: enough to stop a burst from one client.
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

const allowedExtensions = new Set(ATTACHMENT_ACCEPT.split(','));
const extensionOf = (name: string) => {
  const dot = name.lastIndexOf('.');
  return dot === -1 ? '' : name.slice(dot).toLowerCase();
};
const safeFileName = (name: string) =>
  name.replace(/[/\\?%*:|"<>\r\n]/g, '_').slice(-120) || 'attachment';

const mailConfigured = () =>
  Boolean(process.env.ZOHO_HOST && process.env.ZOHO_USER && process.env.ZOHO_PASS);

const buildHtml = (v: ContactValues, fileNames: string[]) => {
  const pkg = getPackage(v.package);
  const rows: [string, string][] = [
    ['Name', v.name],
    ['Email', v.email],
    ['Phone / WhatsApp', v.phone],
    ['Company', v.company || 'Not given'],
    ['Project type', labelFor(projectTypeOptions, v.projectType)],
    ['Budget range', labelFor(budgetOptions, v.budget)],
    ...(pkg ? ([['Package', `${pkg.name} (from ${pkg.price})`]] as [string, string][]) : []),
    ...(fileNames.length
      ? ([['Attachments', fileNames.join(', ')]] as [string, string][])
      : []),
  ];

  const rowHtml = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:6px 12px 6px 0;color:#6b7280;white-space:nowrap;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:6px 0;color:#111827;">${escapeHtml(value)}</td>
        </tr>`
    )
    .join('');

  return `
  <div style="font-family:Arial,sans-serif;background:#f4f5f2;padding:24px;">
    <div style="max-width:640px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
      <div style="background:#121514;color:#aef800;padding:20px 24px;">
        <h2 style="margin:0;font-size:20px;">New project inquiry</h2>
      </div>
      <div style="padding:20px 24px;font-size:14px;line-height:1.6;">
        <table style="border-collapse:collapse;width:100%;">${rowHtml}</table>
        <h3 style="margin:20px 0 8px;font-size:15px;color:#111827;">Project description</h3>
        <p style="margin:0;color:#111827;white-space:pre-wrap;">${escapeHtml(v.description).replace(/\n/g, '<br/>')}</p>
      </div>
      <div style="background:#f3f4f6;color:#6b7280;padding:10px 24px;font-size:12px;">
        Sent from the shafacode.com contact page. Reply to this email to answer ${escapeHtml(v.name)} directly.
      </div>
    </div>
  </div>`;
};

const buildText = (v: ContactValues, fileNames: string[]) =>
  [
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    `Phone / WhatsApp: ${v.phone}`,
    `Company: ${v.company || 'Not given'}`,
    `Project type: ${labelFor(projectTypeOptions, v.projectType)}`,
    `Budget range: ${labelFor(budgetOptions, v.budget)}`,
    v.package ? `Package: ${getPackage(v.package)?.name ?? v.package}` : '',
    fileNames.length ? `Attachments: ${fileNames.join(', ')}` : '',
  ]
    .filter(Boolean)
    .concat('', v.description)
    .join('\n');

export async function POST(req: Request) {
  const length = Number(req.headers.get('content-length') ?? 0);
  if (length > ATTACHMENT_MAX_BYTES + 1024 * 1024) {
    return fail(413, 'too_large', 'Attachments are larger than 4MB in total.');
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return fail(400, 'invalid', 'The form could not be read. Please try again.');
  }

  const field = (key: string) => {
    const value = form.get(key);
    return typeof value === 'string' ? value : '';
  };

  // Honeypot filled: pretend it worked, send nothing.
  if (field('website')) return NextResponse.json({ ok: true });

  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown';
  if (isRateLimited(ip)) {
    return fail(429, 'rate_limited', 'Too many requests. Please try again in a few minutes.');
  }

  const parsed = contactSchema.safeParse({
    name: field('name'),
    email: field('email'),
    phone: field('phone'),
    company: field('company'),
    projectType: field('projectType'),
    budget: field('budget'),
    description: field('description'),
    package: field('package'),
    website: '',
  });
  if (!parsed.success) {
    return fail(400, 'invalid', 'Please check the highlighted fields.', {
      fields: parsed.error.issues.map((i) => i.path.join('.')),
    });
  }
  const values = parsed.data;

  const files = form
    .getAll('attachments')
    .filter((f): f is File => typeof f !== 'string' && f.size > 0);
  if (files.length > ATTACHMENT_MAX_FILES) {
    return fail(400, 'invalid', `Please attach up to ${ATTACHMENT_MAX_FILES} files.`);
  }
  if (files.reduce((sum, f) => sum + f.size, 0) > ATTACHMENT_MAX_BYTES) {
    return fail(413, 'too_large', 'Attachments are larger than 4MB in total.');
  }
  if (files.some((f) => !allowedExtensions.has(extensionOf(f.name)))) {
    return fail(400, 'invalid', 'One of the attachments has a file type we do not accept.');
  }

  const attachments = await Promise.all(
    files.map(async (f) => ({
      filename: safeFileName(f.name),
      content: Buffer.from(await f.arrayBuffer()),
      contentType: f.type || undefined,
    }))
  );
  const fileNames = attachments.map((a) => a.filename);

  let mailSent = false;
  let code: ErrorCode | null = null;

  if (!mailConfigured()) {
    console.warn('[contact-mail] Zoho SMTP env is not set; inquiry was not emailed.');
    code = 'mail_not_configured';
  } else {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.ZOHO_HOST,
        port: Number(process.env.ZOHO_PORT) || 587,
        secure: false,
        auth: { user: process.env.ZOHO_USER, pass: process.env.ZOHO_PASS },
      });
      await transporter.sendMail({
        from: process.env.ZOHO_USER,
        to: process.env.TO_EMAIL || 'aminulislamsagor@shafacode.com',
        replyTo: { name: oneLine(values.name), address: values.email },
        subject: `New project inquiry from ${oneLine(values.name)}`,
        html: buildHtml(values, fileNames),
        text: buildText(values, fileNames),
        attachments,
      });
      mailSent = true;
    } catch (error) {
      console.error('[contact-mail] Email sending error:', error);
      code = 'send_failed';
    }
  }

  // Keep a copy of the lead even when mail fails. Imported lazily so a
  // missing Firebase env cannot break the route itself.
  try {
    const { db } = await import('@/db/firebase-admin');
    await db.collection('project-inquiries').add({
      name: values.name,
      email: values.email,
      phone: values.phone,
      company: values.company,
      projectType: values.projectType,
      budget: values.budget,
      description: values.description,
      package: values.package,
      attachments: fileNames,
      mailSent,
      createdAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('[contact-mail] Could not store inquiry:', error);
  }

  if (mailSent) return NextResponse.json({ ok: true });

  return code === 'mail_not_configured'
    ? fail(503, code, 'Email delivery is not available right now.')
    : fail(502, 'send_failed', 'We could not send your request right now.');
}
