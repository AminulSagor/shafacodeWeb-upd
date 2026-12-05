const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const webHref = (value: string) => {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch {
    return null;
  }
};

/** Renders an email or http(s) link safely; anything else as plain text. */
export default function ContactLink({ value }: { value: string }) {
  if (!value) return <span className="text-slate-500">Not set</span>;
  if (EMAIL.test(value)) {
    return (
      <a href={`mailto:${value}`} className="text-sky-700 hover:underline">
        {value}
      </a>
    );
  }
  const href = webHref(value);
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="text-sky-700 hover:underline">
        {value}
      </a>
    );
  }
  return <span className="text-slate-900">{value}</span>;
}
