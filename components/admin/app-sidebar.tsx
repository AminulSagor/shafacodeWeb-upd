'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Briefcase,
  Clapperboard,
  ContactRound,
  ExternalLink,
  FileText,
  FolderOpen,
  Handshake,
  Images,
  LayoutDashboard,
  Loader2,
  LogOut,
  Newspaper,
  type LucideIcon,
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/shared/logo';
import type { AdminBadgeCounts } from '@/app/(admin)/_lib/counts';

type Item = {
  title: string;
  url: string;
  icon: LucideIcon;
  badge?: keyof AdminBadgeCounts;
  exact?: boolean;
};

// Groups follow the Figma admin side nav (Old Design > Admin Panel).
const groups: { label: string; items: Item[] }[] = [
  {
    label: 'Overview',
    items: [{ title: 'Dashboard', url: '/admin', icon: LayoutDashboard, exact: true }],
  },
  {
    label: 'Content',
    items: [
      { title: 'Projects', url: '/admin/projects', icon: FolderOpen },
      { title: 'Blogs', url: '/admin/blogs', icon: Newspaper },
      { title: 'Media Library', url: '/admin/media', icon: Images },
      { title: 'Video Stories', url: '/admin/video-stories', icon: Clapperboard },
    ],
  },
  {
    label: 'Recruitment',
    items: [
      { title: 'Job Roles', url: '/admin/jobs', icon: Briefcase },
      {
        title: 'Applications',
        url: '/admin/job-applications',
        icon: FileText,
        badge: 'unreadApplications',
      },
    ],
  },
  {
    label: 'Interactions',
    items: [
      {
        title: 'Contact Inquiries',
        url: '/admin/inquiries',
        icon: ContactRound,
        badge: 'newInquiries',
      },
      { title: 'Affiliate Leads', url: '/admin/affiliate-leads', icon: Handshake },
    ],
  },
];

export function AppSidebar({ counts }: { counts: AdminBadgeCounts }) {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  const [signingOut, setSigningOut] = useState(false);

  const isActive = (item: Item) =>
    item.exact ? pathname === item.url : pathname === item.url || pathname.startsWith(`${item.url}/`);

  const signOut = async () => {
    setSigningOut(true);
    try {
      await fetch('/api/login', { method: 'DELETE' });
    } finally {
      window.location.assign('/login');
    }
  };

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-slate-200 bg-slate-100 px-4 py-4">
        <Link
          href="/admin"
          className="flex flex-col items-start gap-1 rounded focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:outline-none"
          onClick={() => setOpenMobile(false)}
        >
          <Logo className="text-slate-900" />
          <span className="pl-1 text-xs text-slate-500">Agency Admin</span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="bg-slate-100">
        {groups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel className="tracking-wider uppercase">{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  const active = isActive(item);
                  const badge = item.badge ? counts[item.badge] : 0;
                  return (
                    <SidebarMenuItem key={item.url}>
                      <SidebarMenuButton
                        asChild
                        isActive={active}
                        className="data-[active=true]:bg-white data-[active=true]:shadow-xs"
                      >
                        <Link
                          href={item.url}
                          aria-current={active ? 'page' : undefined}
                          onClick={() => setOpenMobile(false)}
                        >
                          <item.icon aria-hidden />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                      {badge > 0 && (
                        <SidebarMenuBadge
                          className="rounded-full bg-slate-900 text-white peer-hover/menu-button:text-white peer-data-[active=true]/menu-button:text-white"
                          aria-label={`${badge} new`}
                        >
                          {badge > 99 ? '99+' : badge}
                        </SidebarMenuBadge>
                      )}
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
        <SidebarGroup>
          <SidebarGroupLabel className="tracking-wider uppercase">Website</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="/" target="_blank" rel="noopener">
                    <ExternalLink aria-hidden />
                    <span>View website</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-slate-200 bg-slate-100 p-4">
        <Button className="w-full" onClick={signOut} disabled={signingOut}>
          {signingOut ? <Loader2 className="animate-spin" aria-hidden /> : <LogOut aria-hidden />}
          Sign out
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
