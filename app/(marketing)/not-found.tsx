import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'The page you are looking for does not exist or has moved.',
};

const links = [
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Packages', href: '/packages' },
  { label: 'Blog', href: '/blogs' },
];

/** Site-wide 404, shown inside the normal navbar and footer. */
const NotFound = () => (
  <main className="relative overflow-hidden bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(110,170,10,0.4),transparent_70%)] px-4 pb-24 pt-40 text-center sm:pt-48">
    <div className="mx-auto max-w-2xl">
      <p
        aria-hidden
        className="motion-safe:animate-rise bg-linear-to-b from-brand to-brand/10 bg-clip-text font-heading text-8xl leading-none font-semibold tracking-tighter text-transparent sm:text-9xl"
      >
        404
      </p>
      <h1
        style={{ animationDelay: '80ms' }}
        className="mt-6 motion-safe:animate-rise type-h2 text-white"
      >
        We could not find that page
      </h1>
      <p
        style={{ animationDelay: '160ms' }}
        className="mx-auto mt-4 max-w-md motion-safe:animate-rise text-body"
      >
        The link may be old, or the page may have moved. Head back home, or tell us what you
        were looking for.
      </p>
      <div
        style={{ animationDelay: '240ms' }}
        className="mt-10 flex motion-safe:animate-rise flex-col items-center justify-center gap-4 sm:flex-row"
      >
        <Button asChild variant="brand" size="xl" className="w-full sm:w-auto">
          <Link href="/">Back to Home</Link>
        </Button>
        <Button asChild variant="outline-dark" size="xl" className="group w-full sm:w-auto">
          <Link href="/contact">
            Contact Us
            <ArrowRight className="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>
      <nav aria-label="Popular pages" className="mt-12 border-t border-white/10 pt-8">
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="rounded-sm text-body transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  </main>
);

export default NotFound;
