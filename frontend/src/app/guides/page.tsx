import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { PublicShell } from '@/components/layout/PublicShell';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { RecruitmentSafetyNotice } from '@/components/seo/RecruitmentSafetyNotice';
import { CAREER_GUIDES } from '@/data/guides';

export const metadata: Metadata = {
  title: 'Overseas Career Guides & Application Tips',
  description:
    'Read practical guides on finding overseas jobs from India, applying for Gulf vacancies, preparing your CV, and verifying recruitment agencies safely.',
  alternates: {
    canonical: '/guides',
  },
  openGraph: {
    title: 'Overseas Career Guides & Application Tips | All International Jobs',
    description:
      'Practical guides on finding overseas jobs, applying for Gulf vacancies, CV preparation, and recruitment safety.',
    url: '/guides',
    type: 'website',
  },
};

export default function GuidesIndexPage() {
  return (
    <PublicShell>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Career Guides', path: '/guides' },
        ]}
      />

      <section className="bg-gradient-to-r from-brand-navy to-brand-primary py-12 text-white">
        <div className="container-page">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-100 mb-3">
            <BookOpen className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span>Candidate Resources</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            Overseas Career Guides &amp; Safety Tips
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-blue-100">
            Practical, factual guidance for international job seekers on CV preparation, Gulf job
            applications, and verifying recruitment offers safely.
          </p>
        </div>
      </section>

      <div className="container-page py-12 space-y-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CAREER_GUIDES.map((guide) => (
            <article
              key={guide.slug}
              className="flex flex-col justify-between rounded-2xl border border-blue-100 bg-white p-6 shadow-card hover:border-brand-primary/50 hover:shadow-card-hover transition-all"
            >
              <div>
                <span className="inline-block rounded-lg bg-brand-light px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-primary">
                  {guide.categoryLabel}
                </span>
                <h2 className="mt-3 text-lg font-extrabold text-brand-navy leading-snug">
                  <Link href={`/guides/${guide.slug}`} className="hover:text-brand-primary">
                    {guide.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm text-brand-muted leading-relaxed">{guide.summary}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100">
                <Link
                  href={`/guides/${guide.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-primary hover:text-brand-navy"
                >
                  Read Guide
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/jobs"
            className="rounded-xl bg-brand-primary px-6 py-3 text-sm font-bold text-white hover:bg-brand-navy transition-colors"
          >
            Browse All Job Vacancies
          </Link>
          <Link
            href="/gulf-jobs"
            className="rounded-xl border border-blue-200 bg-white px-6 py-3 text-sm font-bold text-brand-navy hover:bg-brand-light transition-colors"
          >
            Explore Gulf Jobs
          </Link>
        </div>

        <RecruitmentSafetyNotice />
      </div>
    </PublicShell>
  );
}

