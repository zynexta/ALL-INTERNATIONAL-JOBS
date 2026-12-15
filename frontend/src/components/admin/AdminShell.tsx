'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Briefcase,
  Globe2,
  Tags,
  Star,
  Mail,
  FileEdit,
  Settings,
  UserCog,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Loader2,
} from 'lucide-react';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Jobs', href: '/admin/jobs', icon: Briefcase },
  { label: 'Countries', href: '/admin/countries', icon: Globe2 },
  { label: 'Categories', href: '/admin/categories', icon: Tags },
  { label: 'Featured Jobs', href: '/admin/featured', icon: Star },
  { label: 'Contact Messages', href: '/admin/messages', icon: Mail },
  { label: 'Website Content', href: '/admin/content', icon: FileEdit },
  { label: 'General Settings', href: '/admin/settings', icon: Settings },
  { label: 'Admin Profile', href: '/admin/profile', icon: UserCog },
];

export const AdminShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const { admin, loading, logout } = useAdminAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-brand-bg">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-brand-primary" />
          <p className="text-sm font-semibold text-brand-muted">
            Verifying admin session...
          </p>
        </div>
      </div>
    );
  }

  if (!admin) {
    return null;
  }

  const isActive = (href: string) =>
    href === '/admin' ? pathname === '/admin' : pathname.startsWith(href);

  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#052957]/95 via-brand-navy/90 to-[#094A94]/90 backdrop-blur-xl text-white border-r border-white/15 shadow-2xl">
      <div className="flex h-16 items-center justify-between px-4 border-b border-white/15 bg-white/5">
        <Link href="/admin" className="flex items-center gap-2.5 min-w-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo.png"
            alt="ALL INTERNATIONAL JOBS"
            className="h-8 w-8 shrink-0 rounded-full bg-white p-0.5 object-contain"
          />
          <div className="flex flex-col leading-none min-w-0">
            <span className="truncate text-[11px] font-extrabold tracking-wide text-white">
              ALL INTERNATIONAL
            </span>
            <span className="text-[10px] font-bold tracking-widest text-[#7CC4FF] mt-0.5">
              ADMIN PANEL
            </span>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden text-slate-300 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all ${
                active
                  ? 'bg-white/20 backdrop-blur-md border border-white/25 text-white shadow-lg'
                  : 'text-blue-100/85 hover:bg-white/10 hover:text-white border border-transparent'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/15 p-3 bg-white/5">
        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-red-200 hover:bg-red-500/20 hover:text-white transition-colors"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="relative flex min-h-screen bg-gradient-to-br from-[#EAF2FF] via-[#F7FAFF] to-[#DFECFF]">
      {/* Subtle Ambient Glows for Glassmorphism */}
      <div
        className="pointer-events-none fixed top-16 left-72 h-96 w-96 rounded-full bg-brand-primary/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed bottom-10 right-16 h-96 w-96 rounded-full bg-brand-secondary/15 blur-3xl"
        aria-hidden="true"
      />

      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-64 lg:flex-col z-30">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="relative z-10 w-64 max-w-xs">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="relative z-10 flex flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-2 border-b border-blue-100/80 bg-white/80 backdrop-blur-xl px-3.5 sm:px-6 shadow-sm">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden shrink-0 rounded-xl border border-blue-100 bg-white p-2 text-brand-navy shadow-sm hover:bg-brand-light transition-colors"
              aria-label="Open Sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h2 className="truncate text-sm sm:text-base font-extrabold text-brand-navy">
              <span className="sm:hidden">Admin Portal</span>
              <span className="hidden sm:inline">
                ALL INTERNATIONAL JOBS — Admin Portal
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-xl border border-blue-100 bg-white px-3 py-2 text-xs font-bold text-brand-primary shadow-sm hover:bg-brand-light whitespace-nowrap transition-colors"
            >
              View Site <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <div className="hidden sm:flex items-center gap-2 text-right">
              <div>
                <p className="text-xs font-bold text-brand-navy">{admin.name}</p>
                <p className="text-[11px] uppercase tracking-wide text-brand-muted">
                  {admin.role.replace('_', ' ')}
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
};

