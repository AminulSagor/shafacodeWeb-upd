import type { ComponentProps, ReactElement, ReactNode } from "react";
import { isValidElement } from "react";
import Link from "next/link";
import { Lightbulb } from "lucide-react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import MarkdownImage from "./markdown-image";

const codeLanguage = (children: ReactNode) => {
  const child = Array.isArray(children) ? children[0] : children;
  if (!isValidElement(child)) return "";
  const cls = (child as ReactElement<{ className?: string }>).props.className;
  return cls?.match(/language-([\w-]+)/)?.[1] ?? "";
};

const components: Components = {
  h1: ({ children }) => (
    <h2 className="pt-8 text-2xl leading-snug font-semibold tracking-tight text-zinc-100 sm:text-3xl">
      {children}
    </h2>
  ),
  h2: ({ children }) => (
    <h2 className="pt-8 text-2xl leading-snug font-semibold tracking-tight text-zinc-100 sm:text-3xl">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="pt-6 text-xl leading-snug font-medium text-zinc-100 sm:text-2xl">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="pt-4 text-lg font-medium text-zinc-100">{children}</h4>
  ),
  p: ({ children }) => <p>{children}</p>,
  strong: ({ children }) => (
    <strong className="font-semibold text-white">{children}</strong>
  ),
  a: ({ href = "", children }) =>
    href.startsWith("/") || href.startsWith("#") ? (
      <Link
        href={href}
        className="text-brand underline-offset-4 hover:underline"
      >
        {children}
      </Link>
    ) : (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-brand underline-offset-4 hover:underline"
      >
        {children}
      </a>
    ),
  ul: ({ children }) => (
    <ul className="list-disc space-y-3 pl-6 marker:text-brand">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal space-y-3 pl-6 marker:text-brand">
      {children}
    </ol>
  ),
  blockquote: ({ children }) => (
    <aside className="relative flex gap-4 overflow-hidden rounded-lg border border-brand/30 bg-panel p-6 text-base leading-relaxed sm:p-8 [&_p+p]:mt-2 [&_strong]:text-brand [&>div>p:first-child>strong:only-child]:font-heading [&>div>p:first-child>strong:only-child]:text-xl [&>div>p:first-child>strong:only-child]:font-normal">
      <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-brand" />
      <Lightbulb
        className="mt-1 size-5 shrink-0 text-brand motion-safe:animate-float"
        aria-hidden
      />
      <div className="min-w-0">{children}</div>
    </aside>
  ),
  pre: ({ children }) => {
    const lang = codeLanguage(children);
    return (
      <figure className="overflow-hidden rounded-lg border border-white/10 bg-black/60 shadow-2xl shadow-black/25">
        <figcaption className="flex items-center gap-2 border-b border-white/5 bg-white/5 px-4 py-2">
          <span className="size-3 rounded-full bg-red-500/80" />
          <span className="size-3 rounded-full bg-yellow-500/80" />
          <span className="size-3 rounded-full bg-green-500/80" />
          {lang && (
            <span className="pl-4 font-mono text-xs text-body">{lang}</span>
          )}
        </figcaption>
        <pre className="overflow-x-auto p-4 font-mono text-sm leading-5 text-zinc-300">
          {children}
        </pre>
      </figure>
    );
  },
  code: ({ className, children }) =>
    className ? (
      <code className={className}>{children}</code>
    ) : (
      <code className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-sm text-brand">
        {children}
      </code>
    ),
  hr: () => <hr className="border-white/10" />,
  img: ({ src, alt }) => (
    <MarkdownImage src={typeof src === "string" ? src : ""} alt={alt ?? ""} />
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto rounded-lg border border-white/10">
      <table className="w-full text-left text-base">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border-b border-white/10 bg-white/5 px-4 py-2 font-medium text-white">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border-b border-white/5 px-4 py-2">{children}</td>
  ),
};

/** Renders a post body with the Figma "Blog View" article styles. */
const BlogMarkdown = ({
  children,
  ...rest
}: { children: string } & ComponentProps<"div">) => (
  <div
    {...rest}
    className="space-y-4 text-base leading-relaxed text-zinc-200/90 sm:text-lg sm:leading-8 [&>p:first-child]:text-lg [&>p:first-child]:leading-8 sm:[&>p:first-child]:text-xl"
  >
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {children}
    </ReactMarkdown>
  </div>
);

export default BlogMarkdown;
