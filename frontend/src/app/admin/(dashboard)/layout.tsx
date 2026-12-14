import React from 'react';
import { AdminAuthProvider } from '@/components/admin/AdminAuthProvider';
import { AdminShell } from '@/components/admin/AdminShell';

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminAuthProvider>
      <AdminShell>{children}</AdminShell>
    </AdminAuthProvider>
  );
}

