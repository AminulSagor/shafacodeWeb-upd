const TTL_MS = 10 * 60 * 1000;
const checks = new Map<string, { at: number; ok: Promise<boolean> }>();

const probe = async (url: string) => {
  try {
    const res = await fetch(url, {
      method: "HEAD",
      cache: "no-store",
      signal: AbortSignal.timeout(2500),
    });
    return res.ok;
  } catch {
    return false;
  }
};

/**
 * Server-side check that a stored cover URL still answers, so pages do not
 * ship image requests that are bound to fail (the old Supabase project may be
 * gone). Results are memoised per URL for a few minutes. Returns '' for a
 * dead URL, which makes BlogCover use its local placeholder straight away.
 */
export const resolveCover = async (url: string) => {
  if (!url) return "";
  if (url.startsWith("/")) return url;
  const hit = checks.get(url);
  if (hit && Date.now() - hit.at < TTL_MS) return (await hit.ok) ? url : "";
  const ok = probe(url);
  checks.set(url, { at: Date.now(), ok });
  return (await ok) ? url : "";
};
