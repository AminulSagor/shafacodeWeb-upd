'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const inputClass =
  'mt-2 block w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition-colors focus-visible:border-brand/60 focus-visible:ring-2 focus-visible:ring-brand/30';

export default function LoginForm({ next }: { next: string }) {
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    const form = new FormData(e.currentTarget);
    if (!String(form.get('username') ?? '').trim() || !String(form.get('password') ?? '')) {
      setError('Enter your username and password.');
      return;
    }

    setPending(true);
    try {
      const res = await fetch('/api/login', { method: 'POST', body: form });
      if (res.ok) {
        // Full navigation so the new cookie is sent with the next request.
        window.location.assign(next);
        return;
      }
      const data = (await res.json().catch(() => null)) as { error?: string } | null;
      setError(data?.error || 'Sign in failed. Please try again.');
    } catch {
      setError('Network error. Please check your connection and try again.');
    }
    setPending(false);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
      {error && (
        <p
          role="alert"
          className="rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-200"
        >
          {error}
        </p>
      )}
      <div>
        <label htmlFor="login-username" className="text-sm font-medium text-zinc-200">
          Username
        </label>
        <input
          id="login-username"
          name="username"
          autoComplete="username"
          required
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="login-password" className="text-sm font-medium text-zinc-200">
          Password
        </label>
        <input
          id="login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={inputClass}
        />
      </div>
      <Button type="submit" variant="brand" size="xl" className="w-full" disabled={pending}>
        {pending && <Loader2 className="animate-spin" aria-hidden />}
        {pending ? 'Signing in...' : 'Sign in'}
      </Button>
    </form>
  );
}
