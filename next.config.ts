import type { NextConfig } from 'next';

/** Supabase storage hosts that may serve uploaded images (env project first, legacy project kept). */
function supabaseImagePatterns() {
  const hosts = new Set(['ocectkchrhtbvthhwbtc.supabase.co']);
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (url) hosts.add(new URL(url).hostname);
  } catch {
    // An invalid env value must not break the build.
  }
  return [...hosts].map((hostname) => ({
    protocol: 'https' as const,
    hostname,
    pathname: '/storage/v1/object/public/**',
  }));
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: supabaseImagePatterns(),
  },
};

export default nextConfig;
