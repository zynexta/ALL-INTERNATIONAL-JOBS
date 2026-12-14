'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api';
import { AdminUser } from '@/types';

interface AdminAuthContextValue {
  admin: AdminUser | null;
  loading: boolean;
  logout: () => Promise<void>;
  refreshAdmin: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextValue | undefined>(undefined);

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const router = useRouter();
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshAdmin = useCallback(async () => {
    try {
      const res = await apiClient.get('/auth/me');
      setAdmin(res.data.data);
    } catch {
      setAdmin(null);
      if (typeof window !== 'undefined') {
        localStorage.removeItem('aij_admin_token');
        document.cookie = 'aij_admin_session=; path=/; max-age=0; SameSite=Lax';
      }
      router.replace('/admin/login');
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    refreshAdmin();
  }, [refreshAdmin]);

  const logout = async () => {
    try {
      await apiClient.post('/auth/logout');
    } catch {
      // ignore
    } finally {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('aij_admin_token');
        document.cookie = 'aij_admin_session=; path=/; max-age=0; SameSite=Lax';
      }
      setAdmin(null);
      router.replace('/admin/login');
    }
  };

  return (
    <AdminAuthContext.Provider value={{ admin, loading, logout, refreshAdmin }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error('useAdminAuth must be used within AdminAuthProvider');
  }
  return ctx;
};

