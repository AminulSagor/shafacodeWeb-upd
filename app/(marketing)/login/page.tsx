import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/auth-server';
import { safeAdminPath } from '@/lib/auth';
import LoginForm from './login-form';

export const metadata: Metadata = {
  title: 'Admin sign in',
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const { next } = await searchParams;
  const destination = safeAdminPath(Array.isArray(next) ? next[0] : next);

  if (await getAdminSession()) redirect(destination);

  return (
    <main className="flex items-center justify-center px-4 pt-40 pb-28">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-panel p-8 shadow-xl">
        <h1 className="text-2xl font-semibold text-white">Admin sign in</h1>
        <p className="mt-2 text-sm text-body">
          Sign in to manage projects, posts, jobs and inquiries.
        </p>
        <LoginForm next={destination} />
      </div>
    </main>
  );
}
