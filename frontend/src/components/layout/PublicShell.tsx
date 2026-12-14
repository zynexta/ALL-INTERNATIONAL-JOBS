import React from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { getPublicShellData } from '@/lib/publicData';

export const PublicShell: React.FC<{ children: React.ReactNode }> = async ({
  children,
}) => {
  const { settings, countries, categories } = await getPublicShellData();

  return (
    <div className="flex min-h-screen flex-col bg-brand-bg">
      <Header settings={settings} countries={countries} categories={categories} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} countries={countries} categories={categories} />
    </div>
  );
};

