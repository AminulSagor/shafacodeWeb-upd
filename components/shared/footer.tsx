import Link from 'next/link';
import { Facebook, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from './logo';
import { FooterWordmark } from './footer-wordmark';
import { mailto, site } from '@/data/site';

type FooterLink = { label: string; href: string };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Our Process', href: '/#process' },
      { label: 'Portfolio', href: '/portfolio' },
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
  {
    title: 'Get Started',
    links: [
      { label: 'Packages & Pricing', href: '/packages' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Request a Quote', href: '/contact?type=estimate' },
      { label: 'Book a Consultation', href: '/contact?type=consultation' },
    ],
  },
];

const legal: FooterLink[] = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Service', href: '/terms-and-conditions' },
  { label: 'Cookie Policy', href: '/cookie-policy' },
];

const focus = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60';
const contactItem = `inline-flex items-start gap-2.5 rounded-sm transition-colors hover:text-white ${focus}`;
const social = `grid size-10 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition-colors hover:border-brand hover:bg-brand hover:text-brand-ink ${focus}`;

/** Footer: brand and contact, three link columns, legal row, outlined wordmark. */
const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#0b0d0c] text-slate-300">
      <div className="mx-auto max-w-7xl px-6 pt-16 md:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 xl:grid-cols-4">
          <div className="col-span-2 flex flex-col gap-6 md:col-span-3 xl:col-span-1 xl:pr-4">
            <Link href="/" className={`self-start rounded-sm ${focus}`} aria-label="ShafaCode home">
              <Logo className="text-lg" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed">
              ShafaCode builds high performance websites, mobile apps, SaaS platforms, and custom
              software for growing businesses. We combine clean design, transparent development,
              and scalable engineering to turn ideas into reliable digital products.
            </p>
            <ul className="flex flex-col gap-3 text-sm">
              <li>
                <a href={mailto()} className={contactItem}>
                  <Mail className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                  <span className="min-w-0 break-all">{site.email}</span>
                </a>
              </li>
              <li>
                <a href={`tel:${site.phone}`} className={contactItem}>
                  <Phone className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className={contactItem}>
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
                  <span>{site.address} · Working with clients worldwide</span>
                </a>
              </li>
            </ul>
            <div className="flex gap-2">
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ShafaCode on LinkedIn"
                className={social}
              >
                <Linkedin className="size-4" aria-hidden />
              </a>
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ShafaCode on Facebook"
                className={social}
              >
                <Facebook className="size-4" aria-hidden />
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-white">
                {col.title}
              </h2>
              <ul className="mt-5 flex flex-col gap-3.5 text-sm">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className={`rounded-sm transition-colors hover:text-brand ${focus}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 py-6 text-xs sm:text-sm md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} ShafaCode. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={`rounded-sm hover:text-brand ${focus}`}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <FooterWordmark />
    </footer>
  );
};

export default Footer;
