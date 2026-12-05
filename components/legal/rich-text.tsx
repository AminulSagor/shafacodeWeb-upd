import Link from 'next/link';
import type { ReactNode } from 'react';

// Matches [label](href), **bold** or `code` in legal copy (see data/legal.ts).
const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;

/** Renders the tiny inline markup used by the legal copy. */
export function RichText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    const [, label, href, bold, code] = m;
    if (label && href) {
      out.push(
        href.startsWith('/') ? (
          <Link key={at} href={href}>
            {label}
          </Link>
        ) : (
          <a key={at} href={href}>
            {label}
          </a>
        )
      );
    } else if (bold) {
      out.push(<strong key={at}>{bold}</strong>);
    } else if (code) {
      out.push(<code key={at}>{code}</code>);
    }
    last = at + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
