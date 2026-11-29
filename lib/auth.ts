/**
 * Admin session token: `<base64url(payload)>.<base64url(HMAC-SHA256)>`.
 *
 * Uses Web Crypto only, so the same code runs in `proxy.ts`, route handlers,
 * server components and server actions. The cookie is useless without the
 * secret, unlike the old `admin_auth=true` cookie that anyone could set.
 */

export const SESSION_COOKIE = 'admin_session';
/** Session length in seconds (12 hours). */
export const SESSION_MAX_AGE = 60 * 60 * 12;

type SessionPayload = { u: string; iat: number; exp: number };

/**
 * ADMIN_SESSION_SECRET is preferred. Without it the key is derived from the
 * admin credentials, so changing ADMIN_PASS also signs everyone out.
 */
const getSecret = (): string | null => {
  const explicit = process.env.ADMIN_SESSION_SECRET;
  if (explicit && explicit.length >= 32) return explicit;
  const user = process.env.ADMIN_USER;
  const pass = process.env.ADMIN_PASS;
  if (!user || !pass) return null;
  return `shafacode-admin-session:v1:${user}:${pass}`;
};

const encoder = new TextEncoder();

const toBase64Url = (bytes: Uint8Array) => {
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

const fromBase64Url = (value: string): Uint8Array<ArrayBuffer> | null => {
  try {
    const padded = value.replace(/-/g, '+').replace(/_/g, '/');
    const binary = atob(padded + '='.repeat((4 - (padded.length % 4)) % 4));
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
    return out;
  } catch {
    return null;
  }
};

const getKey = async (secret: string) =>
  crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify'],
  );

export const createSessionToken = async (user: string): Promise<string> => {
  const secret = getSecret();
  if (!secret) throw new Error('Admin credentials are not configured.');
  const now = Math.floor(Date.now() / 1000);
  const payload: SessionPayload = { u: user, iat: now, exp: now + SESSION_MAX_AGE };
  const body = toBase64Url(encoder.encode(JSON.stringify(payload)));
  const sig = await crypto.subtle.sign('HMAC', await getKey(secret), encoder.encode(body));
  return `${body}.${toBase64Url(new Uint8Array(sig))}`;
};

/** Returns the session when the token is authentic and not expired, else null. */
export const verifySessionToken = async (
  token: string | undefined | null,
): Promise<SessionPayload | null> => {
  if (!token || token.length > 1024) return null;
  const secret = getSecret();
  if (!secret) return null;
  const [body, sig, extra] = token.split('.');
  if (!body || !sig || extra !== undefined) return null;
  const sigBytes = fromBase64Url(sig);
  if (!sigBytes) return null;
  // subtle.verify compares in constant time.
  const valid = await crypto.subtle.verify(
    'HMAC',
    await getKey(secret),
    sigBytes,
    encoder.encode(body),
  );
  if (!valid) return null;
  const json = fromBase64Url(body);
  if (!json) return null;
  try {
    const payload = JSON.parse(new TextDecoder().decode(json)) as SessionPayload;
    if (typeof payload.exp !== 'number' || payload.exp <= Math.floor(Date.now() / 1000)) {
      return null;
    }
    // A session issued for an old ADMIN_USER is no longer valid.
    if (payload.u !== process.env.ADMIN_USER) return null;
    return payload;
  } catch {
    return null;
  }
};

/** Only same-site admin paths are allowed as the post-login destination. */
export const safeAdminPath = (value: string | null | undefined): string => {
  if (!value || !value.startsWith('/admin') || value.startsWith('//') || value.includes('\\')) {
    return '/admin';
  }
  return value;
};
