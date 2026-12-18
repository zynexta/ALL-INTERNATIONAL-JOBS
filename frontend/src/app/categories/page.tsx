import React from 'react';
import type { Metadata } from 'next';
import { PublicShell } from '@/components/layout/PublicShell';
import { CategoryCard } from '@/components/categories/CategoryCard';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { getPublicShellData } from '@/lib/publicData';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Job Categories',
  description:
    'Browse overseas job categories including Drivers, Construction, Electrical, Technician, Engineers, Hospitality, Healthcare, Welders, Plumbers, and more.',
  alternates: {
    canonical: '/categories',
  },
};

export default async function CategoriesPage() {
  const { categories } = await getPublicShellData();

  return (
    <PublicShell>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Categories', path: '/categories' },
        ]}
      />
      <section className="bg-gradient-to-r from-brand-navy to-brand-primary py-12 text-white">
        <div className="container-page">
          <h1 className="text-3xl sm:text-4xl font-extrabold">Job Categories</h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-blue-100">
            Find overseas job vacancies tailored to your trade, profession, and expertise.
          </p>
        </div>
      </section>

      <div className="container-page py-12">
        {categories.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <p className="text-sm font-medium text-brand-muted">
              No active job categories available right now.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <CategoryCard key={cat._id} category={cat} />
            ))}
          </div>
        )}
      </div>
    </PublicShell>
  );
}
