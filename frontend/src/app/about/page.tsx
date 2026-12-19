import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Target,
  Eye,
  Compass,
  ArrowRight,
  Globe2,
  ShieldCheck,
  Briefcase,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { PublicShell } from '@/components/layout/PublicShell';
import { WhyChooseUsSection } from '@/components/home/WhyChooseUsSection';
import { WhatsAppCtaBanner } from '@/components/home/WhatsAppCtaBanner';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { RecruitmentSafetyNotice } from '@/components/seo/RecruitmentSafetyNotice';
import { getPublicShellData } from '@/lib/publicData';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about ALL INTERNATIONAL JOBS — our mission, vision, recruitment approach, and commitment to connecting global talent with verified employers.',
  alternates: {
    canonical: '/about',
  },
};

export default async function AboutPage() {
  const { settings } = await getPublicShellData();
  const publishedJobs = settings.liveStats?.publishedJobsCount ?? 0;
  const activeCountries = settings.liveStats?.activeCountriesCount ?? 0;

  const pillars = [
    {
      step: '01',
      title: 'Our Mission',
      tag: 'Verified Opportunities',
      description: settings.aboutContent?.mission,
      icon: Target,
      accent: 'from-[#0878E8] to-[#2F8FF5]',
      iconBg: 'from-[#0878E8] to-[#073B78]',
    },
    {
      step: '02',
      title: 'Our Vision',
      tag: 'Global Career Bridge',
      description: settings.aboutContent?.vision,
      icon: Eye,
      accent: 'from-[#0EA5E9] to-[#0878E8]',
      iconBg: 'from-[#0EA5E9] to-[#0878E8]',
    },
    {
      step: '03',
      title: 'Recruitment Approach',
      tag: 'Direct & Transparent',
      description: settings.aboutContent?.approach,
      icon: Compass,
      accent: 'from-[#073B78] to-[#0878E8]',
      iconBg: 'from-[#073B78] to-[#1D4ED8]',
    },
  ];

  return (
    <PublicShell>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ]}
      />
      {/* Modern Hero Banner extending behind floating navbar */}
      <section className="relative -mt-[82px] overflow-hidden bg-gradient-to-br from-[#041F48] via-[#073B78] to-[#0878E8] pt-32 sm:pt-36 pb-20 sm:pb-24 text-white">
        {/* Decorative background glows */}
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#38BDF8]/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-[#2F8FF5]/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-page relative z-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-50 backdrop-blur-md">
                <Globe2 className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>About {settings.siteName || 'ALL INTERNATIONAL JOBS'}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12]">
                Connecting Skilled Talent with{' '}
                <span className="bg-gradient-to-r from-[#38BDF8] via-[#22D3EE] to-[#93C5FD] bg-clip-text text-transparent">
                  Global Opportunities
                </span>
              </h1>

              <p className="max-w-2xl text-sm sm:text-base text-blue-100/90 leading-relaxed">
                {settings.aboutContent?.intro}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-blue-50 backdrop-blur-md">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#38BDF8]" />
                  Verified Vacancies
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-blue-50 backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5 text-[#38BDF8]" />
                  Clear Salary &amp; Benefits
                </span>
              </div>
            </div>

            {/* Right Glassmorphic Summary Card */}
            <div className="lg:col-span-4">
              <div className="rounded-3xl border border-white/20 bg-white/10 p-5 sm:p-6 backdrop-blur-xl shadow-[0_16px_40px_rgba(4,24,58,0.3)] space-y-4">
                <p className="text-xs font-bold uppercase tracking-widest text-[#7CC4FF]">
                  Platform Snapshot
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/15 bg-white/10 p-3.5">
                    <p className="text-2xl font-extrabold text-white">{publishedJobs}+</p>
                    <p className="mt-0.5 text-xs font-medium text-blue-100">Active Vacancies</p>
                  </div>
                  <div className="rounded-2xl border border-white/15 bg-white/10 p-3.5">
                    <p className="text-2xl font-extrabold text-white">{activeCountries}+</p>
                    <p className="mt-0.5 text-xs font-medium text-blue-100">Countries</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-2xl border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-2.5 text-xs font-semibold text-emerald-100">
                  <CheckCircle2 className="h-4 w-4 text-emerald-300 shrink-0" />
                  <span>Direct WhatsApp Document Submission</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Modern 3-Pillar Cards */}
      <section className="relative z-20 -mt-10 sm:-mt-12 pb-16 bg-brand-bg">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="group relative flex flex-col overflow-hidden rounded-3xl border border-blue-100/90 bg-white shadow-[0_14px_38px_rgba(7,59,120,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-[0_22px_48px_rgba(8,120,232,0.14)]"
                >
                  {/* Top Gradient Accent Bar */}
                  <div className={`h-1.5 w-full bg-gradient-to-r ${item.accent}`} />

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${item.iconBg} text-white shadow-lg shadow-blue-500/25 transition-transform duration-300 group-hover:scale-105`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="rounded-full bg-[#EAF3FF] px-3 py-1 text-xs font-extrabold tracking-wider text-brand-primary">
                        {item.step}
                      </span>
                    </div>

                    <h2 className="mt-5 text-xl font-extrabold text-brand-navy tracking-tight">
                      {item.title}
                    </h2>

                    <p className="mt-2.5 flex-1 text-sm sm:text-[15px] leading-relaxed text-brand-muted">
                      {item.description}
                    </p>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-brand-primary">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>{item.tag}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Dual CTA Strip */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/contact"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0878E8] to-[#073B78] px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(8,120,232,0.3)] hover:shadow-[0_14px_30px_rgba(8,120,232,0.4)] hover:-translate-y-0.5 transition-all"
            >
              Contact Our Recruitment Team
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/jobs"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-7 py-3.5 text-sm font-bold text-brand-navy shadow-sm hover:bg-brand-light hover:border-brand-primary transition-all"
            >
              <Briefcase className="h-4 w-4 text-brand-primary" />
              Explore Open Vacancies
            </Link>
          </div>
        </div>
      </section>

      <WhyChooseUsSection settings={settings} />
      <div className="bg-brand-bg py-8">
        <div className="container-page">
          <RecruitmentSafetyNotice />
        </div>
      </div>
      <WhatsAppCtaBanner settings={settings} />
    </PublicShell>
  );
}

