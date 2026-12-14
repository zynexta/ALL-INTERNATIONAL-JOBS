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
    openGraph: {
      title,
      description,
      siteName: settings.siteName,
    },
  };
}

export default async function HomePage() {
  const { settings, countries, categories, latestJobs } = await getHomepageData();

  return (
    <PublicShell>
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

