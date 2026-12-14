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
  FileText,
} from 'lucide-react';
import { PublicShell } from '@/components/layout/PublicShell';
import { JobCard } from '@/components/jobs/JobCard';
import { JobShareButtons } from '@/components/jobs/JobShareButtons';
import { CountryFlag } from '@/components/ui/CountryFlag';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { serverFetch } from '@/lib/api';
import { getPublicShellData } from '@/lib/publicData';
import { formatDate, formatSalary, resolveImageUrl } from '@/lib/utils';
import { buildJobWhatsAppApplyUrl } from '@/lib/whatsapp';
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

  const whatsappApplyUrl = buildJobWhatsAppApplyUrl({
    whatsappNumber: job.whatsappNumber || settings.whatsappNumber,
    jobTitle: job.title,
    countryName: job.country?.name || 'Abroad',
    jobUrl,
  });

  // JobPosting JSON-LD Structured Data
  const jsonLd = {
    '@context': 'https://schema.org/',
    '@type': 'JobPosting',
    title: job.title,
    description: job.description,
    datePosted: job.publishedAt || job.createdAt,
    ...(job.applicationDeadline ? { validThrough: job.applicationDeadline } : {}),
    employmentType: job.jobType.toUpperCase().replace('-', '_'),
    hiringOrganization: {
      '@type': 'Organization',
      name: job.companyName,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: job.city || undefined,
        addressCountry: job.country?.name,
      },
    },
    ...(job.salaryMin || job.salaryMax
      ? {
          baseSalary: {
            '@type': 'MonetaryAmount',
            currency: job.salaryCurrency || 'SAR',
            value: {
              '@type': 'QuantitativeValue',
              minValue: job.salaryMin,
              maxValue: job.salaryMax,
              unitText: 'MONTH',
            },
          },
        }
      : {}),
  };

  const quickSpecs = [
    { label: 'Salary', value: salaryText, icon: Banknote },
    {
      label: 'Location',
      value: job.city ? `${job.city}, ${job.country?.name}` : job.country?.name,
      icon: MapPin,
    },
    { label: 'Category', value: job.category?.name, icon: Briefcase },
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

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
          <p className="mt-2 flex flex-wrap items-center gap-2 text-base text-blue-100 font-medium">
            <Building2 className="h-4 w-4 text-brand-secondary shrink-0" />
            <span>{job.companyName ? `${job.companyName} —` : ''}</span>
            <CountryFlag
              slug={job.country?.slug}
              name={job.country?.name}
              emoji={job.country?.flag}
              isoCode={job.country?.isoCode}
              flagImage={job.country?.flagImage}
              size="sm"
            />
            <span>{job.city ? `${job.city}, ${job.country?.name}` : job.country?.name}</span>
          </p>
        </div>
      </section>

      <div className="container-page py-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Main Job Details */}
          <div className="lg:col-span-8 space-y-6">
            {/* Poster Image (Original proportions, object-contain) */}
            {posterUrl && (
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3 shadow-card flex justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={posterUrl}
                  alt={job.title}
                  className="max-h-[620px] w-auto max-w-full rounded-xl object-contain"
                />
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
          </div>

          {/* Right Sticky Apply Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-2xl border border-brand-primary/20 bg-white p-6 shadow-card">
                <h2 className="text-xl font-extrabold text-brand-navy">
                  Apply via WhatsApp
                </h2>
                <p className="mt-2 text-sm text-brand-muted leading-relaxed">
                  {settings.whatsappApplicationNote ||
                    'Send your CV, licence copy, full-size photo, and passport copy in a single PDF through WhatsApp.'}
                </p>

                <div className="mt-5 rounded-xl bg-brand-light p-4 border border-brand-primary/15">
                  <div className="flex items-start gap-2.5 text-xs font-semibold text-brand-navy">
                    <FileText className="h-4 w-4 text-brand-primary shrink-0 mt-0.5" />
                    <span>
                      Prepare 1 combined PDF: CV + Licence + Full-size Photo + Passport Copy
                    </span>
                  </div>
                </div>

                <a
                  href={whatsappApplyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-xl bg-brand-success px-6 py-4 text-base font-extrabold text-white shadow-lg hover:bg-emerald-600 transition-all"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Apply on WhatsApp
                </a>

                <p className="mt-3 text-center text-xs font-medium text-brand-muted">
                  Official Number: {settings.contactPhone || '+91 8301067734'}
                </p>
              </div>
            </div>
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

