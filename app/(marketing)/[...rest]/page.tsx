import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'The page you are looking for does not exist or has moved.',
};

/**
 * Catches every URL no other route matches and hands it to
 * app/(marketing)/not-found.tsx. The app has two root layouts (marketing and
 * admin), so without this Next.js falls back to its plain built-in 404.
 */
export default function CatchAll() {
  notFound();
}
