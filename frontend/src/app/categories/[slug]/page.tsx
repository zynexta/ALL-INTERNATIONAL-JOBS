import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { PublicShell } from '@/components/layout/PublicShell';
import { JobCard } from '@/components/jobs/JobCard';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { serverFetch } from '@/lib/api';
import { Category, Job } from '@/types';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await serverFetch<{ category: Category }>(`/categories/${slug}`);
  if (!data?.category) return { title: 'Category Not Found' };

  const title = `${data.category.name} Jobs Abroad`;
  const description =
    data.category.description ||
    `Explore active overseas ${data.category.name} job vacancies.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/categories/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/categories/${slug}`,
    },
  };
}

export default async function CategoryDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await serverFetch<{ category: Category; jobs: Job[] }>(
    `/categories/${slug}`,
    { revalidate: 30 }
  );

  if (!data?.category) {
    notFound();
  }

  const { category, jobs } = data;

  return (
    <PublicShell>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Categories', path: '/categories' },
          { name: category.name, path: `/categories/${category.slug}` },
        ]}
      />
      <section className="bg-gradient-to-r from-brand-navy to-brand-primary py-12 text-white">
        <div className="container-page">
          <Link
            href="/categories"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-200 hover:text-white mb-4"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Categories
          </Link>
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
              <DynamicIcon name={category.icon} className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold">
                {category.name} Jobs
              </h1>
              <p className="mt-1 text-sm text-blue-100">
                {jobs.length} Active {jobs.length === 1 ? 'Vacancy' : 'Vacancies'}
              </p>
            </div>
          </div>
          {category.description && (
            <p className="mt-4 max-w-2xl text-sm sm:text-base text-blue-100">
              {category.description}
            </p>
          )}
        </div>
      </section>

      <div className="container-page py-12">
        {jobs.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-card">
            <h2 className="text-lg font-bold text-brand-navy">
              No active vacancies in {category.name} right now
            </h2>
            <p className="mt-2 text-sm text-brand-muted">
              Explore all open international vacancies or check back soon.
            </p>
            <Link
              href="/jobs"
              className="mt-5 inline-block rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-bold text-white"
            >
              Browse All Jobs
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {jobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        )}
      </div>
    </PublicShell>
  );
}

