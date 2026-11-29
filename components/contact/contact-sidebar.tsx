import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
import { Facebook, MapPin, Phone } from 'lucide-react';

type ContactLink = {
  label: string;
  value: ReactNode;
  href: string;
  icon: ReactNode;
};

const figmaIcon = (src: string, width: number, height: number) => (
  <Image src={src} alt="" width={width} height={height} />
);

/** Figma: Contact Page > Side Contact Sidebar (1:1131). */
const contactLinks: ContactLink[] = [
  {
    label: 'WhatsApp',
    value: '+880 1540-233587',
    href: 'https://wa.me/8801540233587',
    icon: figmaIcon('/contact/whatsapp-chat.svg', 20, 20),
  },
  {
    label: 'Email',
    value: (
      <>
        aminulislamsagor@
        <wbr />
        shafacode.com
      </>
    ),
    href: 'mailto:aminulislamsagor@shafacode.com',
    icon: figmaIcon('/contact/mail.svg', 20, 16),
  },
  {
    label: 'LinkedIn',
    value: '@shafacodedotcom',
    href: 'https://www.linkedin.com/company/shafacodedotcom/',
    icon: figmaIcon('/contact/linkedin-briefcase.svg', 20, 19),
  },
  {
    label: 'Facebook',
    value: 'ShafaCode on Facebook',
    href: 'https://www.facebook.com/profile.php?id=61580938442647',
    icon: <Facebook className="size-5 text-brand" aria-hidden />,
  },
];

const delay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties;

const ContactSidebar = () => (
  <aside className="flex flex-col gap-6 lg:col-span-4" aria-label="Other ways to reach us">
    <div data-reveal="right" style={delay(120)} className="relative">
      {/* Figma: 20px lime glow around the card */}
      <div
        aria-hidden
        className="absolute inset-0 rounded-xl bg-brand/15 blur-xl motion-safe:animate-glow-pulse"
      />
      <div className="relative overflow-hidden rounded-xl border border-brand/30 bg-panel p-6 sm:p-8">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-20 size-40 rounded-full bg-brand/20 blur-2xl motion-safe:animate-glow-pulse"
        />
        <h2 className="relative text-3xl font-medium leading-tight text-white">
          Prefer a Direct <span className="block text-brand">Conversation?</span>
        </h2>
        <p className="relative mt-2 text-base leading-6 text-body">
          You can contact us through WhatsApp, email, LinkedIn, or Facebook for a
          quick project discussion.
        </p>

        <ul className="relative mt-2 flex flex-col gap-4 pt-6">
          {contactLinks.map((link) => {
            const external = link.href.startsWith('http');
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-4 rounded-lg border border-transparent p-2.25 outline-none transition-colors duration-300 hover:border-white/10 hover:bg-white/5 focus-visible:border-brand/60 focus-visible:ring-2 focus-visible:ring-brand/30"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-surface transition-[border-color,scale] duration-300 group-hover:border-brand/40 motion-safe:group-hover:scale-110">
                    {link.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium leading-3.5 tracking-wider text-white">
                      {link.label}
                    </span>
                    <span className="block text-sm leading-5 wrap-break-word text-body transition-colors group-hover:text-white">
                      {link.value}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="relative mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 text-sm text-body">
          <a
            href="tel:+8801540233587"
            className="inline-flex items-center gap-2 rounded-md outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            <Phone className="size-4 text-brand" aria-hidden />
            Call +880 1540-233587
          </a>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Swarupkathi%2C%20Barishal%2C%20Bangladesh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            <MapPin className="size-4 text-brand" aria-hidden />
            Barishal, Swarupkathi (Bangladesh)
          </a>
        </div>
      </div>
    </div>

    <div
      data-reveal="right"
      style={delay(240)}
      className="rounded-xl border border-white/5 bg-panel p-6 sm:p-8"
    >
      {/* Figma exports the clock on a 291px wide canvas; keep its size. */}
      <div className="h-6.25 overflow-x-clip">
        <Image src="/contact/clock.svg" alt="" width={291} height={25} className="max-w-none" />
      </div>
      <h2 className="mt-4 text-sm font-medium uppercase leading-3.5 tracking-wider text-white">
        Response time
      </h2>
      <p className="mt-2 text-base leading-6 text-body">
        Our team typically responds to all new project inquiries within{' '}
        <span className="font-medium text-brand">12 hours</span> during business
        days.
      </p>
    </div>
  </aside>
);

export default ContactSidebar;
