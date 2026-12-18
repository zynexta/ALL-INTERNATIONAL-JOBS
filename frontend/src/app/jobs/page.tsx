import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { PublicShell } from '@/components/layout/PublicShell';
import { JobsListingClient } from '@/components/jobs/JobsListingClient';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { getPublicShellData } from '@/lib/publicData';
import { serverFetchWithMeta } from '@/lib/api';
import { Job } from '@/types';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Overseas Job Vacancies',
  description:
    'Browse verified international job vacancies by country, category, salary, and job type. Apply directly via WhatsApp.',
  alternates: {
    canonical: '/jobs',
  },
};

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const query = new URLSearchParams();
  ['search', 'country', 'category', 'jobType', 'urgent', 'freeRecruitment', 'sort', 'page'].forEach((k) => {
    const val = sp[k];
    if (typeof val === 'string' && val) query.set(k, val);
  });
  query.set('limit', '12');

  const [shell, initialRes] = await Promise.all([
    getPublicShellData(),
    serverFetchWithMeta<Job[]>(`/jobs?${query.toString()}`, { revalidate: 0 }),
  ]);

  return (
    <PublicShell>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Overseas Job Vacancies', path: '/jobs' },
        ]}
      />
      {/* Page Banner */}
      <section className="bg-gradient-to-r from-brand-navy to-brand-primary py-12 text-white">
        <div className="container-page">
          <h1 className="text-3xl sm:text-4xl font-extrabold">Overseas Job Vacancies</h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-blue-100">
            Explore active international opportunities across top destinations and apply directly through WhatsApp.
          </p>
        </div>
      </section>

      <Suspense fallback={<div className="container-page py-12">Loading jobs...</div>}>
        <JobsListingClient
          countries={shell.countries}
          categories={shell.categories}
          initialJobs={initialRes?.data || []}
          initialMeta={
            initialRes?.meta || { page: 1, limit: 12, total: 0, totalPages: 0 }
          }
          whatsappNumber={shell.settings.whatsappNumber}
        />
      </Suspense>
    </PublicShell>
  );
}

