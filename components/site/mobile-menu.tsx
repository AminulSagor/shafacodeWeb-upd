'use client';

import * as React from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Mail, Menu, MessageCircle, Phone, Plus, X } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { IconButton } from '@/components/ui/icon-button';
import { Logo } from '@/components/site/logo';
import { mainNav, site } from '@/content/site';
import { serviceHref, services } from '@/content/services';

type State = 'closed' | 'open' | 'closing';
const CLOSE_MS = 520;

const items = [...mainNav, { label: 'Contact', href: '/contact' }];

/**
 * Full-screen menu below 1280px. A curtain drops over the page, then big
 * numbered links rise in one after another; Services opens a compact list.
 *
 * Scroll: the page is locked with `overflow: hidden` on <html> only (no body
 * padding, no position change), so the page never jumps on open or close and
 * the scroll position is exactly where it was. The menu scrolls on its own
 * with overscroll contained, so a swipe never reaches the page behind.
 * Focus moves into the menu, Tab stays inside, Escape closes, and focus
 * returns to the menu button without scrolling.
 * Figma: Mobile Menu 16:2678
 */
export function MobileMenu({ pathname }: { pathname: string }) {
  const [state, setState] = React.useState<State>('closed');
  const [servicesOpen, setServicesOpen] = React.useState(pathname.startsWith('/services'));
  const trigger = React.useRef<HTMLButtonElement>(null);
  const panel = React.useRef<HTMLDivElement>(null);
  /** Whether focus goes back to the menu button once the menu is gone. */
  const restore = React.useRef(true);
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const open = () => setState('open');
  const close = React.useCallback((restoreFocus = true) => {
    restore.current = restoreFocus;
    setState((s) => (s === 'open' ? 'closing' : s));
  }, []);

  // Close when the route changes (a link inside was followed).
  const [lastPath, setLastPath] = React.useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (state === 'open') setState('closing'); // the link click already chose where focus goes
  }
  // One place ends the closing animation (instantly under reduced motion).
  React.useEffect(() => {
    if (state !== 'closing') return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(() => setState('closed'), reduce ? 0 : CLOSE_MS);
    return () => clearTimeout(t);
  }, [state]);

  // While visible: lock page scroll, make the page behind inert, and close at
  // once if the window grows to desktop width (the menu is hidden there).
  const visible = state !== 'closed';
  React.useEffect(() => {
    if (!visible) return;
    const button = trigger.current;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = 'hidden';
    const others = [...document.body.children].filter(
      (c): c is HTMLElement => c instanceof HTMLElement && c !== panel.current && !c.inert
    );
    others.forEach((c) => (c.inert = true));
    const wide = window.matchMedia('(min-width: 80rem)');
    const onWide = () => {
      if (!wide.matches) return;
      restore.current = false;
      setState('closed');
    };
    wide.addEventListener('change', onWide);
    return () => {
      wide.removeEventListener('change', onWide);
      others.forEach((c) => (c.inert = false));
      html.style.overflow = prevOverflow;
      // The page is interactive again: now focus can return to the button.
      if (restore.current) button?.focus({ preventScroll: true });
      restore.current = true;
    };
  }, [visible]);

  React.useEffect(() => {
    if (state !== 'open') return;
    const el = panel.current;
    el?.querySelector<HTMLElement>('[data-autofocus]')?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== 'Tab' || !el) return;
      const f = [...el.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')].filter(
        (x) => x.offsetParent !== null && x.tabIndex >= 0
      );
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      const inside = el.contains(document.activeElement);
      if (e.shiftKey && (!inside || document.activeElement === first)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (!inside || document.activeElement === last)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [state, close]);

  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? 'page' : undefined);
  // Following a link to another page lets that page take focus; a link to the
  // page already open just closes the menu and returns focus to the button.
  const follow = (e: React.MouseEvent<HTMLAnchorElement>) => close(new URL(e.currentTarget.href).pathname === pathname);

  const menu = (
    <div
      ref={panel}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      data-state={state}
      className="mobile-menu fixed inset-0 z-60 flex flex-col bg-canvas xl:hidden"
    >
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-glow opacity-20" />
      <div className="flex h-nav shrink-0 items-center justify-between border-b border-line-subtle px-page">
        <Link href="/" onClick={follow} className="rounded-sm focus-visible:focus-ring">
          <Logo />
        </Link>
        <IconButton aria-label="Close menu" size="md" onClick={() => close()}>
          <X aria-hidden />
        </IconButton>
      </div>

      <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain px-page pt-4 pb-8">
        <ol className="flex flex-col">
          <li className="mobile-menu-item border-b border-line-subtle" style={{ '--i': 0 } as React.CSSProperties}>
            <button
              type="button"
              data-autofocus
              aria-expanded={servicesOpen}
              aria-controls="mobile-services"
              onClick={() => setServicesOpen((o) => !o)}
              className="group flex w-full cursor-pointer items-center gap-4 py-3 text-left focus-visible:focus-ring"
            >
              <span aria-hidden className="w-6 type-mono-xs text-fg-brand tabular">01</span>
              <span className="mobile-menu-line flex-1 overflow-hidden">
                <span className={cn('block type-h1 transition-colors', pathname.startsWith('/services') ? 'text-fg-brand' : 'text-fg')}>Services</span>
              </span>
              <Plus
                aria-hidden
                className={cn('size-6 text-icon-brand transition-transform duration-(--duration-base)', servicesOpen && 'rotate-45')}
              />
            </button>
            <div id="mobile-services" hidden={!servicesOpen} className="pb-4 pl-10">
              <ul className="grid gap-1 sm:grid-cols-2">
                <li>
                  <Link
                    href="/services"
                    onClick={follow}
                    aria-current={pathname === '/services' ? 'page' : undefined}
                    className="flex min-h-11 items-center gap-2 type-label text-fg focus-visible:focus-ring aria-[current=page]:text-fg-brand"
                  >
                    All services <ArrowUpRight className="size-4 text-icon-brand" aria-hidden />
                  </Link>
                </li>
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={serviceHref(s.slug)}
                      onClick={follow}
                      aria-current={current(serviceHref(s.slug))}
                      className="flex min-h-11 items-center gap-3 type-label text-fg-muted focus-visible:focus-ring aria-[current=page]:text-fg-brand"
                    >
                      <s.icon className="size-4.5 shrink-0 text-icon-brand" strokeWidth={1.75} aria-hidden />
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </li>
          {items.map((item, i) => (
            <li key={item.href} className="mobile-menu-item border-b border-line-subtle" style={{ '--i': i + 1 } as React.CSSProperties}>
              <Link
                href={item.href}
                onClick={follow}
                aria-current={current(item.href)}
                className="group flex items-center gap-4 py-3 focus-visible:focus-ring"
              >
                <span aria-hidden className="w-6 type-mono-xs text-fg-brand tabular">{String(i + 2).padStart(2, '0')}</span>
                <span className="mobile-menu-line flex-1 overflow-hidden">
                  <span className="block type-h1 text-fg transition duration-(--duration-base) group-hover:translate-x-2 group-aria-[current=page]:text-fg-brand">
                    {item.label}
                  </span>
                </span>
                <ArrowUpRight aria-hidden className="size-6 text-icon opacity-0 transition-opacity duration-(--duration-base) group-hover:opacity-100 group-aria-[current=page]:text-icon-brand group-aria-[current=page]:opacity-100" />
              </Link>
            </li>
          ))}
        </ol>
      </nav>

      <div className="mobile-menu-foot shrink-0 border-t border-line-subtle px-page pt-4">
        <Button asChild size="lg" className="w-full">
          <Link href="/contact?type=project" onClick={follow}>
            Start a project
            <ArrowRight aria-hidden />
          </Link>
        </Button>
        <ul className="mt-3 flex items-center justify-center gap-1">
          <li>
            <a href={`tel:${site.phone}`} className="inline-flex min-h-11 items-center gap-1.5 px-2.5 type-label-sm text-fg-muted hover:text-fg focus-visible:focus-ring">
              <Phone className="size-4" aria-hidden /> Call
            </a>
          </li>
          <li>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 px-2.5 type-label-sm text-fg-muted hover:text-fg focus-visible:focus-ring">
              <MessageCircle className="size-4" aria-hidden /> WhatsApp
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center gap-1.5 px-2.5 type-label-sm text-fg-muted hover:text-fg focus-visible:focus-ring">
              <Mail className="size-4" aria-hidden /> Email
            </a>
          </li>
        </ul>
      </div>
    </div>
  );

  return (
    <>
      <IconButton
        ref={trigger}
        aria-label="Open menu"
        aria-expanded={state === 'open'}
        aria-haspopup="dialog"
        size="md"
        className="xl:hidden"
        onClick={open}
      >
        <Menu aria-hidden />
      </IconButton>
      {mounted && visible && createPortal(menu, document.body)}
    </>
  );
}
