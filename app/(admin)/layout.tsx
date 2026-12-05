import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import '../globals.css';
import { Toaster } from 'react-hot-toast';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/admin/app-sidebar';
import { requireAdminPage } from '@/lib/auth-server';
import { getAdminBadgeCounts } from '@/app/(admin)/_lib/counts';

const poppins = Poppins({
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: { default: 'ShafaCode Admin', template: '%s | ShafaCode Admin' },
  description: 'ShafaCode content admin',
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // proxy.ts already redirects signed-out visitors; this is the server-side check.
  await requireAdminPage();
  const counts = await getAdminBadgeCounts();

  return (
    <html lang="en">
      <body className={`${poppins.className} bg-slate-50 antialiased`}>
        <SidebarProvider>
          <AppSidebar counts={counts} />
          <div className="flex min-w-0 grow flex-col">
            <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-slate-200 bg-white/90 px-3 backdrop-blur">
              <SidebarTrigger aria-label="Toggle sidebar" />
              <span className="text-sm text-slate-500">ShafaCode admin</span>
            </header>
            <main className="min-w-0 grow p-4 sm:p-6 lg:p-8">
              <div className="mx-auto w-full max-w-7xl">{children}</div>
            </main>
          </div>
          <Toaster position="top-right" />
        </SidebarProvider>
      </body>
    </html>
  );
}
