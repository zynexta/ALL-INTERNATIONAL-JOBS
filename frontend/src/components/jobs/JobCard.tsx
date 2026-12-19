import React from 'react';
import Link from 'next/link';
import {
  Building2,
  Banknote,
  ArrowRight,
  Flame,
  BadgeCheck,
  Star,
  Clock,
  UserCheck,
  GraduationCap,
  Briefcase,
  Languages,
  Home,
  Image as ImageIcon,
} from 'lucide-react';
import { Job } from '@/types';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { formatSalary, getCountryFlagUrl, resolveImageUrl } from '@/lib/utils';
import { buildJobWhatsAppApplyUrl } from '@/lib/whatsapp';

interface JobCardProps {
  job: Job;
  whatsappNumber?: string;
  isPreview?: boolean;
}

export const JobCard: React.FC<JobCardProps> = ({
  job,
  whatsappNumber,
  isPreview = false,
}) => {
  const posterUrl = resolveImageUrl(job.posterImage || job.thumbnailImage);
  const flagUrl = getCountryFlagUrl(
    job.country?.slug,
    job.country?.name,
    job.country?.isoCode,
    job.country?.flagImage
  );
  const hasSalaryInfo = Boolean(job.salaryMin || job.salaryMax || job.salaryDescription);
  const salaryLabel = hasSalaryInfo
    ? formatSalary(
        job.salaryMin,
        job.salaryMax,
        job.salaryCurrency,
        job.salaryDescription,
        job.salaryPeriod
      )
    : '';

  const ageText =
    job.ageLimit ||
    (job.ageMin && job.ageMax
      ? `${job.ageMin} - ${job.ageMax} Yrs`
      : job.ageMax
      ? `Below ${job.ageMax} Yrs`
      : job.ageMin
      ? `${job.ageMin}+ Yrs`
      : '');

  const benefitLabels: string[] = [];
  if (job.benefits?.accommodation) benefitLabels.push('Accommodation');
  if (job.benefits?.transportation) benefitLabels.push('Transport');
  if (job.benefits?.food) benefitLabels.push('Food');
  if (job.benefits?.medicalInsurance) benefitLabels.push('Medical');
  if (job.benefits?.annualLeave) benefitLabels.push('Leave');
  const benefitsText = benefitLabels.join(', ');

  const siteUrl =
    typeof window !== 'undefined'
      ? window.location.origin
      : process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  const whatsappUrl = buildJobWhatsAppApplyUrl({
    whatsappNumber: job.whatsappNumber || whatsappNumber,
    jobTitle: job.title || 'Job Vacancy',
    countryName: job.country?.name || 'Abroad',
    jobUrl: job.slug ? `${siteUrl}/jobs/${job.slug}` : undefined,
  });

  const jobCategories =
    job.categories && job.categories.length > 0
      ? job.categories
      : job.category
      ? [job.category]
      : [];

  const rolesPreview =
    job.jobRoles && job.jobRoles.length > 0
      ? job.jobRoles.slice(0, 3).join(', ') +
        (job.jobRoles.length > 3 ? ` +${job.jobRoles.length - 3} more` : '')
      : '';

  const infoRows = [
    ...(rolesPreview ? [{ label: 'Roles', value: rolesPreview, icon: Briefcase }] : []),
    ...(salaryLabel ? [{ label: 'Salary', value: salaryLabel, icon: Banknote }] : []),
    ...(job.dutyHours ? [{ label: 'Duty', value: job.dutyHours, icon: Clock }] : []),
    ...(ageText ? [{ label: 'Age', value: ageText, icon: UserCheck }] : []),
    ...(job.qualification
      ? [{ label: 'Qual.', value: job.qualification, icon: GraduationCap }]
      : []),
    ...(!rolesPreview && job.experience
      ? [{ label: 'Exp.', value: job.experience, icon: Briefcase }]
      : []),
    ...(job.languageRequirements
      ? [{ label: 'Lang.', value: job.languageRequirements, icon: Languages }]
      : []),
    ...(benefitsText ? [{ label: 'Benefits', value: benefitsText, icon: Home }] : []),
  ];

  // For poster-only jobs with no extra text fields, show compact helpful rows so cards stay balanced with zero blank gap
  const displayRows =
    infoRows.length > 0
      ? infoRows.slice(0, 4)
      : [
          {
            label: 'Details',
            value: 'Full roles & salary shown in poster',
            icon: ImageIcon,
          },
          {
            label: 'Apply',
            value: 'Send CV & documents on WhatsApp',
            icon: WhatsAppIcon,
          },
        ];

  const locationText = job.city
    ? `${job.country?.name || ''} (${job.city})`
    : job.country?.name || 'International';

  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-blue-100 bg-white p-2.5 sm:p-3.5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-primary/40 hover:shadow-card-hover overflow-hidden">
      <div>
        {/* 1. Original Portrait-Safe Recruitment Poster (never cropped, clickable) */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-slate-100 bg-white flex items-center justify-center">
          {posterUrl ? (
            isPreview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={posterUrl}
                alt={`${job.title} recruitment poster`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain"
              />
            ) : (
              <Link href={`/jobs/${job.slug}`} className="block h-full w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={posterUrl}
                  alt={`${job.title} recruitment poster`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain transition-transform duration-200 hover:scale-[1.02]"
                />
              </Link>
            )
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center text-center px-3 text-slate-400">
              <ImageIcon className="h-8 w-8 mb-1 text-brand-primary/30" />
              <p className="text-[11px] font-semibold text-brand-muted">
                Poster Preview
              </p>
            </div>
          )}

          {/* Compact Overlay Status Badges */}
          {(job.isUrgent || job.isFeatured || job.isFreeRecruitment) && (
            <div className="absolute top-2 left-2 right-2 flex flex-wrap gap-1">
              {job.isUrgent && (
                <span className="inline-flex items-center gap-0.5 rounded-full bg-red-600/95 px-2 py-0.5 text-[10px] font-bold text-white shadow-sm">
                  <Flame className="h-2.5 w-2.5" /> Urgent
                </span>
              )}
              {job.isFreeRecruitment && (
                <span className="inline-flex items-center gap-0.5 rounded-full bg-brand-success/95 px-2 py-0.5 text-[10px] font-bold text-white shadow-sm">
                  <BadgeCheck className="h-2.5 w-2.5" /> Free
                </span>
              )}
              {job.isFeatured && (
                <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-500/95 px-2 py-0.5 text-[10px] font-bold text-white shadow-sm">
                  <Star className="h-2.5 w-2.5" /> Featured
                </span>
              )}
            </div>
          )}
        </div>

        {/* 2. Job Title & Employer */}
        <div className="mt-2.5">
          {isPreview ? (
            <h3 className="text-xs sm:text-sm font-extrabold text-brand-navy leading-snug line-clamp-1">
              {job.title || 'Job Title'}
            </h3>
          ) : (
            <Link href={`/jobs/${job.slug}`} className="block group">
              <h3 className="text-xs sm:text-sm font-extrabold text-brand-navy group-hover:text-brand-primary transition-colors leading-snug line-clamp-1">
                {job.title}
              </h3>
            </Link>
          )}

          {job.companyName && (
            <p className="mt-0.5 flex items-center gap-1 text-[11px] sm:text-xs font-medium text-brand-muted">
              <Building2 className="h-3 w-3 shrink-0 text-slate-400" />
              <span className="truncate">{job.companyName}</span>
            </p>
          )}
        </div>

        {/* 3. Job Metadata Pills (single clean aligned row) */}
        <div className="mt-2 flex items-center gap-1.5 min-w-0">
          <span className="inline-flex items-center gap-1 rounded-md bg-[#EAF3FF] px-2 py-0.5 text-[10px] sm:text-[11px] font-bold text-brand-navy min-w-0 truncate">
            {flagUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={flagUrl}
                alt={job.country?.name || ''}
                loading="lazy"
                decoding="async"
                width={16}
                height={10}
                className="h-2.5 w-4 rounded-[2px] object-cover shrink-0"
              />
            ) : (
              <span className="shrink-0">{job.country?.flag || '🌍'}</span>
            )}
            <span className="truncate">{locationText}</span>
          </span>

          {jobCategories.length > 0 && (
            <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold text-brand-text shrink-0 max-w-[48%]">
              <span className="truncate">{jobCategories[0].name}</span>
              {jobCategories.length > 1 && (
                <span className="rounded bg-brand-light px-1 py-px text-[9px] font-extrabold text-brand-primary shrink-0">
                  +{jobCategories.length - 1}
                </span>
              )}
            </span>
          )}
        </div>

        {/* 4. Compact Structured Job Information Panel */}
        <div className="mt-2.5 rounded-xl border border-blue-100/90 bg-[#F2F7FF] p-2.5 space-y-1.5">
          {displayRows.map((row) => {
            const Icon = row.icon;
            return (
              <div key={row.label} className="flex items-start gap-1.5 text-[11px]">
                <Icon className="h-3.5 w-3.5 shrink-0 text-brand-navy/75 mt-0.5" />
                <p className="text-brand-text leading-tight line-clamp-1">
                  <span className="font-bold text-brand-navy">{row.label}:</span>{' '}
                  <span className="font-medium text-slate-700">{row.value}</span>
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. Compact Action Buttons */}
      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2">
        {isPreview ? (
          <span className="inline-flex items-center justify-center gap-1 rounded-lg border border-brand-primary/40 bg-white px-2.5 py-2 text-[11px] font-bold text-brand-primary">
            Details
            <ArrowRight className="h-3 w-3" />
          </span>
        ) : (
          <Link
            href={`/jobs/${job.slug}`}
            className="inline-flex items-center justify-center gap-1 rounded-lg border border-brand-primary/40 bg-white px-2.5 py-2 text-[11px] font-bold text-brand-primary hover:bg-brand-light transition-colors"
          >
            Details
            <ArrowRight className="h-3 w-3" />
          </Link>
        )}

        <a
          href={isPreview ? undefined : whatsappUrl}
          target={isPreview ? undefined : '_blank'}
          rel={isPreview ? undefined : 'noopener noreferrer'}
          onClick={isPreview ? (e) => e.preventDefault() : undefined}
          className="inline-flex items-center justify-center gap-1 rounded-lg bg-brand-success px-2.5 py-2 text-[11px] font-bold text-white shadow-sm hover:bg-emerald-600 transition-colors cursor-pointer"
        >
          <WhatsAppIcon className="h-3.5 w-3.5" />
          WhatsApp
        </a>
      </div>
    </article>
  );
};
