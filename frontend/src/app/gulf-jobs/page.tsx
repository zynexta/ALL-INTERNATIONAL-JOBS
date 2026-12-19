import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Globe2 } from 'lucide-react';
import { PublicShell } from '@/components/layout/PublicShell';
import { JobCard } from '@/components/jobs/JobCard';
import { CountryFlag } from '@/components/ui/CountryFlag';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { RecruitmentSafetyNotice } from '@/components/seo/RecruitmentSafetyNotice';
import { serverFetch } from '@/lib/api';
import { getPublicShellData } from '@/lib/publicData';
import { Country, Job } from '@/types';

export const dynamic = 'force-dynamic';

const GCC_SLUGS = ['saudi-arabia', 'uae', 'qatar', 'kuwait', 'oman', 'bahrain'];

export const metadata: Metadata = {
  title: 'Gulf Jobs & Latest Gulf Job Vacancies',
  description:
    'Explore active Gulf jobs and overseas vacancies across Saudi Arabia, UAE, Qatar, Kuwait, Oman, and Bahrain. Browse roles and apply directly via WhatsApp.',
  alternates: {
    canonical: '/gulf-jobs',
  },
  openGraph: {
    title: 'Gulf Jobs & Latest Gulf Job Vacancies | All International Jobs',
    description:
      'Explore active Gulf jobs and overseas vacancies across Saudi Arabia, UAE, Qatar, Kuwait, Oman, and Bahrain.',
    url: '/gulf-jobs',
    type: 'website',
  },
};

export default async function GulfJobsPage() {
  const [shell, ...countryResults] = await Promise.all([
    getPublicShellData(),
    ...GCC_SLUGS.map((slug) =>
      serverFetch<{ country: Country; jobs: Job[] }>(`/countries/${slug}`, {
        revalidate: 30,
      })
    ),
  ]);

  const gccCountries = shell.countries.filter((c) => GCC_SLUGS.includes(c.slug));

  const jobMap = new Map<string, Job>();
  countryResults.forEach((res) => {
    (res?.jobs || []).forEach((job) => {
      if (!jobMap.has(job._id)) {
        jobMap.set(job._id, job);
      }
    });
  });

  const gulfJobs = Array.from(jobMap.values()).sort((a, b) => {
    const aTime = new Date(a.publishedAt || a.createdAt).getTime();
    const bTime = new Date(b.publishedAt || b.createdAt).getTime();
    return bTime - aTime;
  });

  return (
    <PublicShell>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Gulf Jobs', path: '/gulf-jobs' },
        ]}
      />

      <section className="bg-gradient-to-r from-brand-navy to-brand-primary py-12 sm:py-14 text-white">
        <div className="container-page">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-100 mb-3">
            <Globe2 className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span>GCC Recruitment Destinations</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            Gulf Jobs &amp; Latest Gulf Job Vacancies
          </h1>
          <p className="mt-3 max-w-3xl text-sm sm:text-base text-blue-100 leading-relaxed">
            Explore current overseas job openings across Saudi Arabia, United Arab Emirates (UAE),
            Qatar, Kuwait, Oman, and Bahrain. Select a destination below or review active job
            posters to apply via WhatsApp.
          </p>
        </div>
      </section>

      <div className="container-page py-10 sm:py-12 space-y-10">
        {/* GCC Country Quick Links */}
        {gccCountries.length > 0 && (
          <section aria-label="Gulf Destinations">
            <h2 className="text-lg font-extrabold text-brand-navy mb-4">
              Browse Gulf Jobs by Country
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {gccCountries.map((country) => (
                <Link
                  key={country._id}
                  href={`/countries/${country.slug}`}
                  className="flex items-center justify-between gap-2 rounded-2xl border border-blue-100 bg-white p-3.5 shadow-card hover:border-brand-primary hover:bg-brand-light/40 transition-all"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <CountryFlag
                      slug={country.slug}
                      name={country.name}
                      emoji={country.flag}
                      isoCode={country.isoCode}
                      flagImage={country.flagImage}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-brand-navy truncate">
                        {country.name}
                      </p>
                      <p className="text-[11px] font-semibold text-brand-muted">
                        {country.jobCount || 0}{' '}
                        {country.jobCount === 1 ? 'Vacancy' : 'Vacancies'}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-brand-primary shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Active Gulf Vacancies */}
        <section aria-label="Active Gulf Vacancies">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <h2 className="text-xl sm:text-2xl font-extrabold text-brand-navy">
              Active Gulf Job Openings ({gulfJobs.length})
            </h2>
            <Link
              href="/jobs"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-brand-primary hover:underline"
            >
              View All Global Jobs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {gulfJobs.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-card space-y-4">
              <h3 className="text-lg font-bold text-brand-navy">
                No active Gulf vacancies are listed at this moment
              </h3>
              <p className="max-w-xl mx-auto text-sm text-brand-muted">
                Check back soon for newly published openings across Saudi Arabia, UAE, Qatar,
                Kuwait, Oman, and Bahrain, or browse all destinations.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link
                  href="/jobs"
                  className="rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-bold text-white"
                >
                  Browse All Jobs
                </Link>
                <Link
                  href="/guides"
                  className="rounded-xl border border-blue-200 bg-brand-light px-5 py-2.5 text-sm font-bold text-brand-navy"
                >
                  Read Gulf Career Guides
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
              {gulfJobs.map((job) => (
                <JobCard
                  key={job._id}
                  job={job}
                  whatsappNumber={shell.settings.whatsappNumber}
                />
              ))}
            </div>
          )}
        </section>

        <RecruitmentSafetyNotice />
      </div>
    </PublicShell>
  );
}

