import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';

/** Server-side session helpers (server components, actions, route handlers). */

export const getAdminSession = async () => {
  const store = await cookies();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
};

/** For server actions: true when the caller holds a valid admin session. */
export const isAdmin = async () => (await getAdminSession()) !== null;

/** For admin pages and layouts: sends signed-out visitors to the login page. */
export const requireAdminPage = async () => {
  const session = await getAdminSession();
  if (!session) redirect('/login');
  return session;
};

export const UNAUTHORIZED_MESSAGE = 'Your session has expired. Please sign in again.';
