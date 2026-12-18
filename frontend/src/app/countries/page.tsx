import React from 'react';
import type { Metadata } from 'next';
import { PublicShell } from '@/components/layout/PublicShell';
import { CountryCard } from '@/components/countries/CountryCard';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { getPublicShellData } from '@/lib/publicData';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Explore Countries',
  description:
    'Browse overseas job opportunities by destination country including Saudi Arabia, UAE, Qatar, Kuwait, Oman, Bahrain, and more.',
  alternates: {
    canonical: '/countries',
  },
};

export default async function CountriesPage() {
  const { countries } = await getPublicShellData();

  return (
    <PublicShell>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Countries', path: '/countries' },
        ]}
      />
      <section className="bg-gradient-to-r from-brand-navy to-brand-primary py-12 text-white">
        <div className="container-page">
          <h1 className="text-3xl sm:text-4xl font-extrabold">Explore Countries</h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-blue-100">
            Select an international destination to explore verified job vacancies and recruitment opportunities.
          </p>
        </div>
      </section>

      <div className="container-page py-10 sm:py-12">
        {countries.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <p className="text-brand-muted font-medium">
              No active countries available right now.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {countries.map((country) => (
              <CountryCard key={country._id} country={country} showImageOnMobile />
            ))}
          </div>
        )}
      </div>
    </PublicShell>
  );
}
