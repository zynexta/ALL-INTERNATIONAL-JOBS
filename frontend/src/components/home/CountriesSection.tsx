import React from 'react';
import Link from 'next/link';
import { ArrowRight, Globe2 } from 'lucide-react';
import { Country } from '@/types';
import { CountryCard } from '@/components/countries/CountryCard';

interface CountriesSectionProps {
  countries: Country[];
}

export const CountriesSection: React.FC<CountriesSectionProps> = ({ countries }) => {
  return (
    <section className="py-12 sm:py-14 bg-brand-bg">
      <div className="container-page">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-9">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-primary">
              <Globe2 className="h-3.5 w-3.5" />
              <span>GLOBAL DESTINATIONS</span>
            </div>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-brand-navy">
              Explore Opportunities by{' '}
              <span className="relative inline-block text-brand-primary">
                Country
                <span
                  className="absolute -bottom-1 left-0 right-0 h-1 rounded-full bg-brand-primary/30"
                  aria-hidden="true"
                />
              </span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-brand-muted">
              Discover overseas job vacancies across multiple international destinations.
            </p>
          </div>

          <Link
            href="/countries"
            className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-brand-primary/30 bg-white px-5 py-2.5 text-sm font-bold text-brand-navy shadow-sm hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all shrink-0"
          >
            View All Countries
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Country Grid: 2 cols compact on mobile (6 cards), 3-5 cols image cards on tablet/desktop */}
        {countries.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <p className="text-sm font-medium text-brand-muted">
              No active destination countries available right now.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 sm:gap-5 [&>*:nth-child(n+7)]:hidden sm:[&>*:nth-child(n+7)]:block">
              {countries.slice(0, 15).map((country) => (
                <CountryCard key={country._id} country={country} showImageOnMobile />
              ))}
            </div>

            {/* Mobile-only centered View All Countries button */}
            <div className="mt-6 flex justify-center sm:hidden">
              <Link
                href="/countries"
                className="inline-flex items-center gap-2 rounded-xl border border-brand-primary/35 bg-white px-6 py-2.5 text-sm font-bold text-brand-primary shadow-sm active:scale-[0.98] hover:bg-brand-primary hover:text-white transition-all"
              >
                View All Countries
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
};
