import Link from 'next/link';
import { Logo } from './logo';
import { Facebook, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { mailto, site } from '@/data/site';

const columns = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Our Process', href: '/#process' },
      { label: 'Portfolio', href: '/portfolio' },
      { label: 'Packages', href: '/packages' },
      { label: 'Careers', href: '/careers' },
      { label: 'Blog', href: '/blogs' },
      { label: 'Partner Program', href: '/affiliate' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Custom Software', href: '/services/custom-software-development' },
      { label: 'Web Application', href: '/services/web-application-development' },
      { label: 'Mobile Apps', href: '/services/mobile-app-development' },
      { label: 'SaaS Solutions', href: '/services/saas-development' },
      { label: 'UI/UX Design', href: '/services/ui-ux-design' },
      { label: 'WordPress Development', href: '/services/wordpress-development' },
      { label: 'IoT Development', href: '/services/iot-embedded-systems' },
    ],
  },
];

const contactItem =
  'flex items-start gap-3 rounded-sm transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#0b0d0c] text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="flex items-center" aria-label="ShafaCode home">
              <Logo className="text-lg" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              ShafaCode builds high performance websites, mobile apps, SaaS
              platforms, and custom software for growing businesses. We combine
              clean design, transparent development, and scalable engineering
              to turn ideas into reliable digital products.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ShafaCode on LinkedIn"
                className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-slate-200 transition-colors hover:bg-brand hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
              >
                <Linkedin className="h-4 w-4" aria-hidden />
              </a>
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ShafaCode on Facebook"
                className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-slate-200 transition-colors hover:bg-brand hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
              >
                <Facebook className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-white">
                {col.title}
              </h2>
              <ul className="mt-5 space-y-3 text-sm">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="rounded-sm transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-white">
              Contact
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a href={`tel:${site.phone}`} className={contactItem}>
                  <Phone className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={mailto()} className={contactItem}>
                  <Mail className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                  <span className="min-w-0 break-all">{site.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={site.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={contactItem}
                >
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                  {site.address}
                </a>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-5 inline-block rounded-sm text-sm font-medium text-brand underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
            >
              Request a quote
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} ShafaCode. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-brand">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-brand">
              Terms of Service
            </Link>
            <Link href="/cookie-policy" className="hover:text-brand">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
