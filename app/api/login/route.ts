import { createHash, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { createSessionToken, SESSION_COOKIE, SESSION_MAX_AGE } from '@/lib/auth';

export const runtime = 'nodejs';

const LEGACY_COOKIE = 'admin_auth';

// Per-instance limiter: 10 failed attempts per IP in 15 minutes.
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 10;
const failures = new Map<string, number[]>();
const recentFailures = (ip: string) =>
  (failures.get(ip) ?? []).filter((t) => Date.now() - t < WINDOW_MS);
const recordFailure = (ip: string) => {
  const list = recentFailures(ip);
  list.push(Date.now());
  failures.set(ip, list);
  if (failures.size > 5000) failures.clear();
};

/** Compares two strings in constant time (hashing first evens out lengths). */
const safeEqual = (a: string, b: string) =>
  timingSafeEqual(
    createHash('sha256').update(a).digest(),
    createHash('sha256').update(b).digest(),
  );

const clientIp = (req: Request) =>
  req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
  req.headers.get('x-real-ip') ||
  'local';

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
};

export async function POST(req: Request) {
  const expectedUser = process.env.ADMIN_USER;
  const expectedPass = process.env.ADMIN_PASS;
  if (!expectedUser || !expectedPass) {
    console.error('[login] ADMIN_USER / ADMIN_PASS are not set.');
    return NextResponse.json(
      { ok: false, error: 'Admin sign-in is not configured.' },
      { status: 503 },
    );
  }

  const ip = clientIp(req);
  if (recentFailures(ip).length >= MAX_FAILURES) {
    return NextResponse.json(
      { ok: false, error: 'Too many attempts. Please wait 15 minutes and try again.' },
      { status: 429 },
    );
  }

  let username = '';
  let password = '';
  try {
    const form = await req.formData();
    const u = form.get('username');
    const p = form.get('password');
    username = typeof u === 'string' ? u.trim() : '';
    password = typeof p === 'string' ? p : '';
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  // Evaluate both comparisons so timing does not reveal which one failed.
  const userOk = safeEqual(username, expectedUser);
  const passOk = safeEqual(password, expectedPass);
  if (!userOk || !passOk) {
    recordFailure(ip);
    return NextResponse.json(
      { ok: false, error: 'Incorrect username or password.' },
      { status: 401 },
    );
  }

  failures.delete(ip);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, await createSessionToken(expectedUser), {
    ...cookieOptions,
    maxAge: SESSION_MAX_AGE,
  });
  cookieStore.delete(LEGACY_COOKIE);
  return NextResponse.json({ ok: true });
}

/** Sign out. */
export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, '', { ...cookieOptions, maxAge: 0 });
  cookieStore.delete(LEGACY_COOKIE);
  return NextResponse.json({ ok: true });
}
