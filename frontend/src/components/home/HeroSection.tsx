'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Plane } from 'lucide-react';
import { Country, WebsiteSettings } from '@/types';
import { HeroSearchBar } from '@/components/home/HeroSearchBar';
import { HeroTrustBadges } from '@/components/home/HeroTrustBadges';
import { StatsBar } from '@/components/home/StatsBar';

interface HeroSectionProps {
  settings: WebsiteSettings;
  countries: Country[];
}

export const HeroSection: React.FC<HeroSectionProps> = ({ settings, countries }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const heading = settings.heroHeading || 'Your Gateway to Global Career Opportunities';
  const headingWords = heading.trim().split(' ');
  const lastWord = headingWords.length > 1 ? headingWords.pop() : '';
  const mainHeading = headingWords.join(' ');

  return (
    <section
      className={`relative -mt-[82px] flex flex-col justify-between lg:min-h-screen ${
        dropdownOpen ? 'z-30' : 'z-10'
      } bg-[#052B59] text-white overflow-x-clip`}
    >
      {/* Full-Height Hero Background (extends behind floating navbar AND behind bottom stats bar) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0 bg-gradient-to-br from-[#052B59] via-[#07448E] to-[#087FEA]">
        <div className="relative h-full w-full lg:pt-10">
          <Image
            src="/images/hero-bg.jpg"
            alt=""
            aria-hidden="true"
            fill
            sizes="100vw"
            quality={75}
            className="object-cover object-center opacity-95"
          />
        </div>

        {/* Soft top navy blend behind floating navbar */}
        <div
          className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#052B59]/90 via-[#052B59]/45 to-transparent"
          aria-hidden="true"
        />

        {/* Subtle left-side navy gradient for text legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#052B59]/80 via-[#052B59]/30 to-transparent lg:from-[#052B59]/50 lg:via-transparent"
          aria-hidden="true"
        />

        {/* Subtle Blue Glow Behind Right-Side Workers */}
        <div
          className="hidden lg:block absolute right-12 bottom-16 h-96 w-96 rounded-full bg-[#38BDF8]/25 blur-3xl"
          aria-hidden="true"
        />
      </div>

      {/* Main Hero Content */}
      <div className="container-page relative pt-24 sm:pt-24 lg:pt-[92px] flex-1 flex flex-col justify-between">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 flex-1">
          {/* Left Column: Badge, Headline, Description, Search Bar, Trust Indicators */}
          <div className="relative z-30 lg:col-span-6 space-y-4 lg:space-y-4 lg:self-center lg:pt-4 lg:pb-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-bold tracking-wide text-blue-50 backdrop-blur-md">
              <Plane className="h-3.5 w-3.5 text-[#38BDF8] -rotate-12" />
              <span>{settings.heroBadge || 'International Recruitment'}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[48px] xl:text-[52px] font-extrabold leading-[1.12] tracking-tight text-white">
              {mainHeading}{' '}
              {lastWord && (
                <span className="bg-gradient-to-r from-[#38BDF8] via-[#22D3EE] to-[#60A5FA] bg-clip-text text-transparent">
                  {lastWord}
                </span>
              )}
            </h1>

            <p className="max-w-xl text-sm sm:text-base lg:text-[17px] leading-relaxed text-blue-100/90">
              {settings.heroDescription}
            </p>

            {/* Job Search Bar */}
            <div className="pt-1">
              <HeroSearchBar
                countries={countries}
                onDropdownToggle={setDropdownOpen}
              />
            </div>

            {/* Trust Indicators */}
            <HeroTrustBadges indicators={settings.heroTrustIndicators} />
          </div>

          {/* Right Column: Transparent Workers Image Blended Naturally */}
          <div className="relative z-10 lg:col-span-6 flex justify-center lg:justify-end self-end lg:-mb-8">
            <div className="relative w-full max-w-md sm:max-w-lg lg:w-[112%] lg:max-w-none lg:-mr-10 xl:-mr-14">
              <Image
                src="/images/hero-workers.png"
                alt="International professionals in construction, hospitality, and technical sectors"
                width={1024}
                height={683}
                priority
                fetchPriority="high"
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 512px, 640px"
                quality={82}
                className="w-full h-auto max-h-[380px] sm:max-h-[420px] lg:max-h-[440px] xl:max-h-[500px] object-contain object-bottom drop-shadow-[0_18px_35px_rgba(4,30,66,0.35)]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Integrated Frosted-Glass Statistics Bar inside the Hero Blue Backdrop */}
      <div className="relative z-20 pb-6 sm:pb-8 lg:pb-8">
        <StatsBar settings={settings} />
      </div>

      {/* Smooth Curved Transition into the Next Section (#F7FAFF) */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 overflow-hidden leading-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-6 sm:h-8"
          preserveAspectRatio="none"
        >
          <path
            d="M0 24C360 56 1080 56 1440 24V56H0V24Z"
            fill="#F7FAFF"
          />
        </svg>
      </div>
    </section>
  );
};
