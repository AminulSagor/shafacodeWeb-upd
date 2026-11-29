import Image from 'next/image';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';

// Markdown from the admin is rendered as React elements only: no raw HTML
// (no rehype-raw), and react-markdown strips unsafe URL schemes.
const components: Components = {
  h1: ({ children }) => (
    <h2 className="mt-4 border-t border-white/10 pt-8 first:mt-0 text-4xl font-medium leading-tight tracking-tight text-white first:border-0 first:pt-0 sm:text-5xl">
      {children}
    </h2>
  ),
  h2: ({ children }) => (
    <h2 className="mt-4 border-t border-white/10 pt-8 first:mt-0 text-4xl font-medium leading-tight tracking-tight text-white first:border-0 first:pt-0 sm:text-5xl sm:leading-14.5">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="pt-2 text-xl font-semibold leading-7 text-white">{children}</h3>
  ),
  h4: ({ children }) => (
    <h4 className="text-base font-semibold leading-6 text-white">{children}</h4>
  ),
  p: ({ children }) => (
    <p className="text-base leading-7 text-body sm:text-lg sm:leading-7.5">{children}</p>
  ),
  ul: ({ children }) => <ul className="flex flex-col gap-4">{children}</ul>,
  ol: ({ children }) => (
    <ol className="flex list-decimal flex-col gap-3 pl-6 text-base leading-6 text-zinc-200 marker:text-brand">
      {children}
    </ol>
  ),
  // Bullets get the lime check; ordered list items keep their numbers.
  li: ({ children }) => (
    <li className="flex gap-3 text-base leading-6 text-zinc-200 in-[ol]:list-item">
      <Image
        src="/careers/check.svg"
        alt=""
        width={20}
        height={24}
        className="shrink-0 self-start in-[ol]:hidden"
      />
      <span className="min-w-0">{children}</span>
    </li>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-white">{children}</strong>
  ),
  em: ({ children }) => <em className="text-white/90">{children}</em>,
  a: ({ href, children }) => {
    const external = !!href && /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        className="text-brand underline decoration-brand/40 underline-offset-4 transition-colors hover:decoration-brand"
        {...(external ? { target: '_blank', rel: 'noopener noreferrer nofollow' } : {})}
      >
        {children}
      </a>
    );
  },
  blockquote: ({ children }) => (
    <blockquote className="rounded-lg border-l-2 border-brand bg-white/3 px-5 py-4 [&_p]:text-base">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="border-white/10" />,
  code: ({ children }) => (
    <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-zinc-200">{children}</code>
  ),
  pre: ({ children }) => (
    <pre className="overflow-x-auto rounded-lg bg-black/40 p-4 text-sm">{children}</pre>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm text-body">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border-b border-white/10 px-3 py-2 font-semibold text-white">{children}</th>
  ),
  td: ({ children }) => <td className="border-b border-white/5 px-3 py-2">{children}</td>,
  img: () => null,
};

const JobDescription = ({ markdown }: { markdown: string }) => (
  <div className="flex flex-col gap-4">
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {markdown}
    </ReactMarkdown>
  </div>
);

export default JobDescription;
