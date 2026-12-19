import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  MapPin,
  Building2,
  Banknote,
  Clock,
  Users,
  Calendar,
  Briefcase,
  CheckCircle2,
  ArrowLeft,
  Flame,
  BadgeCheck,
} from 'lucide-react';
import { PublicShell } from '@/components/layout/PublicShell';
import { JobCard } from '@/components/jobs/JobCard';
import { JobShareButtons } from '@/components/jobs/JobShareButtons';
import { PosterLightbox } from '@/components/jobs/PosterLightbox';
import { JobApplyBox } from '@/components/jobs/JobApplyBox';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { RecruitmentSafetyNotice } from '@/components/seo/RecruitmentSafetyNotice';
import { JobViewTracker } from '@/components/analytics/JobViewTracker';
import { CountryFlag } from '@/components/ui/CountryFlag';
import { serverFetch } from '@/lib/api';
import { getPublicShellData } from '@/lib/publicData';
import { formatDate, formatSalary, resolveImageUrl } from '@/lib/utils';
import { buildJobWhatsAppApplyUrl } from '@/lib/whatsapp';
import { assessJobPostingEligibility } from '@/lib/jobPosting';
import { Job } from '@/types';

export const dynamic = 'force-dynamic';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await serverFetch<{ job: Job }>(`/jobs/${slug}`, { revalidate: 30 });

  if (!data?.job) {
    return {
      title: 'Job Not Found',
    };
  }

  const { job } = data;
  const title =
    job.seoTitle || `${job.title} in ${job.country?.name || 'Abroad'} | ALL INTERNATIONAL JOBS`;
  const description =
    job.seoDescription ||
    job.shortDescription ||
    `Apply for ${job.title} at ${job.companyName} in ${job.country?.name}.`;
  const canonicalUrl = `${SITE_URL}/jobs/${job.slug}`;
  const ogImage = resolveImageUrl(job.posterImage || job.thumbnailImage);

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: 'article',
      ...(ogImage ? { images: [{ url: ogImage }] } : {}),
    },
  };
}

export default async function JobDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [data, shell] = await Promise.all([
    serverFetch<{ job: Job; relatedJobs: Job[] }>(`/jobs/${slug}`, { revalidate: 30 }),
    getPublicShellData(),
  ]);

  if (!data?.job) {
    notFound();
  }

  const { job, relatedJobs } = data;
  const { settings } = shell;
  const jobUrl = `${SITE_URL}/jobs/${job.slug}`;
  const posterUrl = resolveImageUrl(job.posterImage || job.thumbnailImage);
  const salaryText = formatSalary(
    job.salaryMin,
    job.salaryMax,
    job.salaryCurrency,
    job.salaryDescription,
    job.salaryPeriod
  );

  const ageDisplay =
    job.ageLimit ||
    (job.ageMin && job.ageMax
      ? `${job.ageMin} - ${job.ageMax} Years`
      : job.ageMax
      ? `Below ${job.ageMax} Years`
      : job.ageMin
      ? `${job.ageMin}+ Years`
      : '');

  const jobPostingAssessment = assessJobPostingEligibility({
    title: job.title,
    companyName: job.companyName,
    description: job.description,
    datePosted: job.publishedAt || job.createdAt,
    countryName: job.country?.name,
    countryIsoCode: job.country?.isoCode,
    city: job.city,
    jobType: job.jobType,
    applicationDeadline: job.applicationDeadline,
    salaryMin: job.salaryMin,
    salaryMax: job.salaryMax,
    jobRoles: job.jobRoles,
    status: job.status,
  });

  // JobPosting JSON-LD Structured Data (emitted only for eligible individual vacancies with genuine visible details)
  const jsonLd = jobPostingAssessment.isEligible
    ? {
        '@context': 'https://schema.org/',
        '@type': 'JobPosting',
        title: job.title.trim(),
        description: jobPostingAssessment.factualDescription,
        datePosted: job.publishedAt || job.createdAt,
        ...(job.applicationDeadline ? { validThrough: job.applicationDeadline } : {}),
        ...(job.jobType ? { employmentType: job.jobType.toUpperCase().replace(/-/g, '_') } : {}),
        hiringOrganization: {
          '@type': 'Organization',
          name: job.companyName.trim(),
        },
        jobLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            ...(job.city?.trim() ? { addressLocality: job.city.trim() } : {}),
            addressCountry: jobPostingAssessment.countryCodeOrName,
          },
        },
        ...(job.salaryMin || job.salaryMax
          ? {
              baseSalary: {
                '@type': 'MonetaryAmount',
                currency: job.salaryCurrency || 'SAR',
                value: {
                  '@type': 'QuantitativeValue',
                  ...(job.salaryMin ? { minValue: job.salaryMin } : {}),
                  ...(job.salaryMax ? { maxValue: job.salaryMax } : {}),
                  unitText:
                    job.salaryPeriod === 'Daily'
                      ? 'DAY'
                      : job.salaryPeriod === 'Hourly'
                      ? 'HOUR'
                      : 'MONTH',
                },
              },
            }
          : {}),
      }
    : null;

  const categoryNames =
    job.categories && job.categories.length > 0
      ? job.categories.map((c) => c.name).join(', ')
      : job.category?.name;

  const quickSpecs = [
    ...(job.salaryMin || job.salaryMax || job.salaryDescription
      ? [{ label: 'Salary', value: salaryText, icon: Banknote }]
      : []),
    {
      label: 'Location',
      value: job.city ? `${job.city}, ${job.country?.name}` : job.country?.name,
      icon: MapPin,
    },
    { label: 'Category', value: categoryNames, icon: Briefcase },
    { label: 'Job Type', value: job.jobType, icon: Clock },
    { label: 'Recruitment Type', value: job.recruitmentType, icon: BadgeCheck },
    ...(job.vacancies ? [{ label: 'Vacancies', value: `${job.vacancies} Positions`, icon: Users }] : []),
    ...(job.dutyHours ? [{ label: 'Duty Hours', value: job.dutyHours, icon: Clock }] : []),
    ...(job.applicationDeadline
      ? [{ label: 'Deadline', value: formatDate(job.applicationDeadline), icon: Calendar }]
      : []),
  ].filter((item) => Boolean(item.value));

  const benefitEntries = [
    { label: 'Accommodation', value: job.benefits?.accommodation },
    { label: 'Food Allowance', value: job.benefits?.food },
    { label: 'Transportation', value: job.benefits?.transportation },
    { label: 'Medical Insurance', value: job.benefits?.medicalInsurance },
    { label: 'Annual Leave', value: job.benefits?.annualLeave },
  ].filter((b) => Boolean(b.value));

  return (
    <PublicShell>
      <JobViewTracker
        slug={job.slug}
        country={job.country?.slug}
        category={job.category?.slug}
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Jobs', path: '/jobs' },
          ...(job.country?.slug
            ? [{ name: job.country.name, path: `/countries/${job.country.slug}` }]
            : []),
          { name: job.title, path: `/jobs/${job.slug}` },
        ]}
      />
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      {/* Top Breadcrumb Banner */}
      <section className="bg-brand-navy py-8 text-white">
        <div className="container-page">
          <Link
            href="/jobs"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-200 hover:text-white mb-4"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to All Jobs
          </Link>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            {job.isUrgent && (
              <span className="inline-flex items-center gap-1 rounded-full bg-red-500/20 border border-red-400/30 px-3 py-1 text-xs font-bold text-red-100">
                <Flame className="h-3.5 w-3.5" /> Urgent Hiring
              </span>
            )}
            {job.isFreeRecruitment && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 px-3 py-1 text-xs font-bold text-emerald-100">
                <BadgeCheck className="h-3.5 w-3.5" /> Free Recruitment
              </span>
            )}
            {job.publishedAt && (
              <span className="text-xs text-blue-200">
                Posted on {formatDate(job.publishedAt)}
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold">{job.title}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-base text-blue-100 font-medium">
            <Building2 className="h-4 w-4 text-brand-secondary shrink-0" />
            {job.companyName && <span>{job.companyName} —</span>}
            {job.country?.slug ? (
              <Link
                href={`/countries/${job.country.slug}`}
                className="inline-flex items-center gap-2 hover:text-white underline-offset-4 hover:underline"
              >
                <CountryFlag
                  slug={job.country.slug}
                  name={job.country.name}
                  emoji={job.country.flag}
                  isoCode={job.country.isoCode}
                  flagImage={job.country.flagImage}
                  size="sm"
                />
                <span>{job.city ? `${job.city}, ${job.country.name}` : job.country.name}</span>
              </Link>
            ) : (
              <span>{job.city || 'International'}</span>
            )}
          </div>

          {/* Clickable Category Links */}
          {(job.categories?.length || job.category?.slug) && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {(job.categories && job.categories.length > 0
                ? job.categories
                : job.category
                ? [job.category]
                : []
              ).map((cat) => (
                <Link
                  key={cat._id || cat.slug}
                  href={`/categories/${cat.slug}`}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-2.5 py-1 text-xs font-semibold text-blue-50 hover:bg-white/20 transition-colors"
                >
                  <Briefcase className="h-3 w-3 text-brand-secondary" />
                  {cat.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="container-page py-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Main Job Details */}
          <div className="lg:col-span-8 space-y-6">
            {/* Poster Image (Original proportions, click-to-zoom lightbox) */}
            {posterUrl && <PosterLightbox src={posterUrl} alt={job.title} />}

            {/* Roles Listed in This Poster (for multi-role posters) */}
            {job.jobRoles && job.jobRoles.length > 0 && (
              <div className="rounded-2xl border border-blue-100 bg-white p-5 sm:p-6 shadow-card">
                <h2 className="text-base sm:text-lg font-extrabold text-brand-navy mb-3">
                  Positions Available in This Recruitment
                </h2>
                <div className="flex flex-wrap gap-2">
                  {job.jobRoles.map((role) => (
                    <span
                      key={role}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-blue-100 bg-[#F2F7FF] px-3 py-1.5 text-xs sm:text-sm font-bold text-brand-navy"
                    >
                      <Briefcase className="h-3.5 w-3.5 text-brand-primary shrink-0" />
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Overview Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              {quickSpecs.map((spec) => {
                const Icon = spec.icon;
                return (
                  <div key={spec.label} className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-brand-muted">{spec.label}</p>
                      <p className="text-sm font-bold text-brand-navy">{spec.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Description & Details (Only render when any content is present) */}
            {(job.description ||
              (job.responsibilities && job.responsibilities.length > 0) ||
              (job.requirements && job.requirements.length > 0) ||
              job.experience ||
              job.qualification ||
              ageDisplay ||
              job.languageRequirements ||
              job.gender ||
              benefitEntries.length > 0 ||
              (job.benefits?.otherBenefits && job.benefits.otherBenefits.length > 0)) && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-card space-y-6">
              {job.description && (
                <div>
                  <h2 className="text-xl font-extrabold text-brand-navy mb-3">Job Description</h2>
                  <p className="whitespace-pre-line text-sm sm:text-base leading-relaxed text-brand-text">
                    {job.description}
                  </p>
                </div>
              )}

              {job.responsibilities && job.responsibilities.length > 0 && (
                <div>
                  <h3 className="text-lg font-extrabold text-brand-navy mb-3">
                    Key Responsibilities
                  </h3>
                  <ul className="space-y-2.5">
                    {job.responsibilities.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base text-brand-text">
                        <CheckCircle2 className="h-5 w-5 text-brand-primary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {job.requirements && job.requirements.length > 0 && (
                <div>
                  <h3 className="text-lg font-extrabold text-brand-navy mb-3">
                    Requirements & Eligibility
                  </h3>
                  <ul className="space-y-2.5">
                    {job.requirements.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base text-brand-text">
                        <CheckCircle2 className="h-5 w-5 text-brand-success shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Candidate Criteria (Only render non-empty optional fields) */}
              {(job.experience ||
                job.qualification ||
                ageDisplay ||
                job.languageRequirements ||
                job.gender) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl bg-brand-bg p-5 border border-slate-200/70">
                  {job.experience && (
                    <div>
                      <p className="text-xs font-semibold text-brand-muted">Experience</p>
                      <p className="text-sm font-bold text-brand-navy">{job.experience}</p>
                    </div>
                  )}
                  {job.qualification && (
                    <div>
                      <p className="text-xs font-semibold text-brand-muted">Qualification</p>
                      <p className="text-sm font-bold text-brand-navy">{job.qualification}</p>
                    </div>
                  )}
                  {ageDisplay && (
                    <div>
                      <p className="text-xs font-semibold text-brand-muted">Age Limit</p>
                      <p className="text-sm font-bold text-brand-navy">{ageDisplay}</p>
                    </div>
                  )}
                  {job.languageRequirements && (
                    <div>
                      <p className="text-xs font-semibold text-brand-muted">Language Requirements</p>
                      <p className="text-sm font-bold text-brand-navy">{job.languageRequirements}</p>
                    </div>
                  )}
                  {job.gender && (
                    <div>
                      <p className="text-xs font-semibold text-brand-muted">Gender</p>
                      <p className="text-sm font-bold text-brand-navy">{job.gender}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Benefits */}
              {(benefitEntries.length > 0 ||
                (job.benefits?.otherBenefits && job.benefits.otherBenefits.length > 0)) && (
                <div>
                  <h3 className="text-lg font-extrabold text-brand-navy mb-3">
                    Benefits & Perks
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {benefitEntries.map((b) => (
                      <div
                        key={b.label}
                        className="rounded-xl border border-slate-200/80 bg-slate-50 px-4 py-3"
                      >
                        <p className="text-xs font-semibold text-brand-muted">{b.label}</p>
                        <p className="text-sm font-bold text-brand-navy">{b.value}</p>
                      </div>
                    ))}
                  </div>
                  {job.benefits?.otherBenefits && job.benefits.otherBenefits.length > 0 && (
                    <ul className="mt-3 space-y-1.5">
                      {job.benefits.otherBenefits.map((ob, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-brand-text">
                          <CheckCircle2 className="h-4 w-4 text-brand-success shrink-0" />
                          {ob}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
            )}

            {/* Share Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
              <span className="text-sm font-bold text-brand-navy">Share this vacancy:</span>
              <JobShareButtons
                jobTitle={job.title}
                countryName={job.country?.name || 'Abroad'}
                jobUrl={jobUrl}
              />
            </div>

            <RecruitmentSafetyNotice compact />
          </div>

          {/* Right Sticky Apply Sidebar */}
          <aside className="lg:col-span-4">
            <JobApplyBox
              whatsappNumber={job.whatsappNumber || settings.whatsappNumber}
              jobTitle={job.title}
              countryName={job.country?.name || 'Abroad'}
              jobUrl={jobUrl}
              jobRoles={job.jobRoles || []}
              applicationNote={
                settings.whatsappApplicationNote ||
                'Send your CV, licence copy, full-size photo, and passport copy in a single PDF through WhatsApp.'
              }
              contactPhone={settings.contactPhone || '+91 8301067734'}
            />
          </aside>
        </div>

        {/* Related Jobs */}
        {relatedJobs && relatedJobs.length > 0 && (
          <section className="mt-16 pt-12 border-t border-slate-200">
            <h2 className="text-2xl font-extrabold text-brand-navy mb-6">
              Related Job Vacancies
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedJobs.slice(0, 3).map((rel) => (
                <JobCard key={rel._id} job={rel} />
              ))}
            </div>
          </section>
        )}
      </div>
    </PublicShell>
  );
}

