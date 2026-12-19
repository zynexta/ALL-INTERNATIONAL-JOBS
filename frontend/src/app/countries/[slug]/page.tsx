import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { PublicShell } from '@/components/layout/PublicShell';
import { JobCard } from '@/components/jobs/JobCard';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { serverFetch } from '@/lib/api';
import { getPublicShellData } from '@/lib/publicData';
import { getCountryFlagUrl, resolveImageUrl } from '@/lib/utils';
import { Country, Job } from '@/types';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await serverFetch<{ country: Country }>(`/countries/${slug}`);
  if (!data?.country) return { title: 'Country Not Found' };

  const title = `Jobs in ${data.country.name}`;
  const description =
    data.country.description ||
    `Explore active overseas job vacancies in ${data.country.name}.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/countries/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/countries/${slug}`,
    },
  };
}

export default async function CountryDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [data, shell] = await Promise.all([
    serverFetch<{ country: Country; jobs: Job[] }>(
      `/countries/${slug}`,
      { revalidate: 30 }
    ),
    getPublicShellData(),
  ]);

  if (!data?.country) {
    notFound();
  }

  const { country, jobs } = data;
  const bannerImg = resolveImageUrl(country.image);
  const flagUrl = getCountryFlagUrl(
    country.slug,
    country.name,
    country.isoCode,
    country.flagImage
  );

  return (
    <PublicShell>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Countries', path: '/countries' },
          { name: country.name, path: `/countries/${country.slug}` },
        ]}
      />
      <section className="relative overflow-hidden bg-brand-navy py-14 text-white">
        {bannerImg && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={bannerImg}
            alt={country.name}
            className="absolute inset-0 h-full w-full object-cover opacity-20"
          />
        )}
        <div className="container-page relative z-10">
          <Link
            href="/countries"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-200 hover:text-white mb-4"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Countries
          </Link>
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-white/40 bg-white/10 shadow-md">
              {flagUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={flagUrl}
                  alt={`${country.name} flag`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-2xl">{country.flag}</span>
              )}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold">
              Jobs in {country.name}
            </h1>
          </div>
          {country.description && (
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-blue-100">
              {country.description}
            </p>
          )}
          <p className="mt-4 inline-block rounded-full bg-white/15 px-4 py-1 text-xs font-bold">
            {jobs.length} Active {jobs.length === 1 ? 'Vacancy' : 'Vacancies'}
          </p>
        </div>
      </section>

      <div className="container-page py-12">
        {jobs.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-card">
            <h2 className="text-lg font-bold text-brand-navy">
              No active vacancies in {country.name} right now
            </h2>
            <p className="mt-2 text-sm text-brand-muted">
              Browse all open international vacancies or check back soon.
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

        {/* Contextual Category & Gulf Internal Links */}
        {shell.categories.length > 0 && (
          <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h2 className="text-base font-extrabold text-brand-navy">
                Explore Job Categories in {country.name} &amp; Abroad
              </h2>
              <Link
                href="/gulf-jobs"
                className="text-xs font-bold text-brand-primary hover:underline"
              >
                Explore All Gulf Jobs &rarr;
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {shell.categories.slice(0, 12).map((cat) => (
                <Link
                  key={cat._id}
                  href={`/categories/${cat.slug}`}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-brand-navy hover:border-brand-primary hover:bg-brand-light transition-colors"
                >
                  {cat.name} Jobs
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </PublicShell>
  );
}

