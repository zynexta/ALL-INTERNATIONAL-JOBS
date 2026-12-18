import React from 'react';
import type { Metadata } from 'next';
import { PublicShell } from '@/components/layout/PublicShell';
import { HeroSection } from '@/components/home/HeroSection';
import { CountriesSection } from '@/components/home/CountriesSection';
import { CategoriesSection } from '@/components/home/CategoriesSection';
import { LatestJobsSection } from '@/components/home/LatestJobsSection';
import { HowToApplySection } from '@/components/home/HowToApplySection';
import { WhyChooseUsSection } from '@/components/home/WhyChooseUsSection';
import { WhatsAppCtaBanner } from '@/components/home/WhatsAppCtaBanner';
import { getHomepageData } from '@/lib/publicData';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getHomepageData();
  const title =
    settings.defaultSeoTitle ||
    `${settings.siteName} | ${settings.siteTagline || 'Overseas Job Vacancies'}`;
  const description =
    settings.defaultSeoDescription || settings.siteTagline || settings.heroDescription;

  return {
    title,
    description,
    alternates: {
      canonical: '/',
    },
    openGraph: {
      title,
      description,
      url: '/',
      siteName: settings.siteName,
    },
  };
}

export default async function HomePage() {
  const { settings, countries, categories, latestJobs } = await getHomepageData();
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://allinternationaljobs.com').replace(
    /\/+$/,
    ''
  );

  const sameAs = Object.values(settings.socialLinks || {}).filter(
    (v): v is string => typeof v === 'string' && v.trim().length > 0
  );

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: settings.siteName || 'ALL INTERNATIONAL JOBS',
      url: siteUrl,
      logo: `${siteUrl}/images/logo.png`,
      ...(settings.email ? { email: settings.email } : {}),
      ...(settings.contactPhone ? { telephone: settings.contactPhone } : {}),
      ...(sameAs.length > 0 ? { sameAs } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: settings.siteName || 'ALL INTERNATIONAL JOBS',
      url: siteUrl,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${siteUrl}/jobs?search={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
  ];

  return (
    <PublicShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HeroSection settings={settings} countries={countries} />
      <CountriesSection countries={countries} />
      <CategoriesSection categories={categories} />
      <LatestJobsSection jobs={latestJobs} whatsappNumber={settings.whatsappNumber} />
      <HowToApplySection settings={settings} />
      <WhyChooseUsSection settings={settings} />
      <WhatsAppCtaBanner settings={settings} />
    </PublicShell>
  );
}

