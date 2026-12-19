'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronRight, Globe2 } from 'lucide-react';
import { Country } from '@/types';
import { getCountryFlagUrl, resolveImageUrl } from '@/lib/utils';

interface CountryCardProps {
  country: Country;
  showImageOnMobile?: boolean;
}

export const CountryCard: React.FC<CountryCardProps> = ({
  country,
  showImageOnMobile = false,
}) => {
  const imgUrl = resolveImageUrl(country.image);
  const flagUrl = getCountryFlagUrl(
    country.slug,
    country.name,
    country.isoCode,
    country.flagImage
  );
  const [imgError, setImgError] = useState(false);
  const [flagError, setFlagError] = useState(false);

  const count = country.jobCount ?? 0;
  const vacancyText =
    count === 0
      ? 'No Vacancies'
      : count === 1
      ? '1 Vacancy'
      : `${count} Vacancies`;

  return (
    <Link
      href={`/countries/${country.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-blue-100 sm:border-slate-200/80 bg-white shadow-card transition-all duration-200 active:scale-[0.98] sm:hover:-translate-y-0.5 hover:border-brand-primary/40 hover:shadow-card-hover focus:outline-none focus:ring-2 focus:ring-brand-primary/40"
    >
      {/* Destination Image (Hidden on Mobile unless showImageOnMobile is true) */}
      <div
        className={`${
          showImageOnMobile ? 'block' : 'hidden sm:block'
        } relative aspect-[16/10] w-full overflow-hidden bg-brand-light`}
      >
        {imgUrl && !imgError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imgUrl}
            alt={`${country.name} destination`}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-[center_20%] transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-navy to-brand-primary text-white/80">
            <Globe2 className="h-8 w-8" />
          </div>
        )}
      </div>

      {/* Info Area (Compact 2-Col Mobile + Desktop Card Footer) */}
      <div className="flex flex-1 items-center justify-between gap-2 px-2.5 py-2.5 sm:px-3.5 sm:py-3">
        <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-brand-bg shadow-sm">
            {flagUrl && !flagError ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={flagUrl}
                alt={`${country.name} flag`}
                loading="lazy"
                decoding="async"
                width={32}
                height={32}
                onError={() => setFlagError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-base leading-none">{country.flag || '🌍'}</span>
            )}
          </span>
          <div className="min-w-0">
            <h3 className="truncate text-xs sm:text-sm font-extrabold text-brand-navy group-hover:text-brand-primary transition-colors">
              {country.name}
            </h3>
            <p
              className={`truncate text-[11px] sm:text-xs font-semibold ${
                count > 0 ? 'text-brand-muted' : 'text-slate-500'
              }`}
            >
              {vacancyText}
            </p>
          </div>
        </div>

        <span
          className="flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand-primary transition-colors group-hover:bg-brand-primary group-hover:text-white"
          aria-hidden="true"
        >
          <ChevronRight className="h-3.5 w-3.5 sm:hidden" />
          <ArrowRight className="hidden sm:block h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
};
