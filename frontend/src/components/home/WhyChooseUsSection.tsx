import React from 'react';
import Image from 'next/image';
import {
  Plane,
  Handshake,
} from 'lucide-react';
import { WebsiteSettings } from '@/types';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { resolveImageUrl } from '@/lib/utils';

interface WhyChooseUsSectionProps {
  settings: WebsiteSettings;
}

export const WhyChooseUsSection: React.FC<WhyChooseUsSectionProps> = ({ settings }) => {
  const items = settings.whyChooseUsItems || [];
  const visualImage = resolveImageUrl(settings.heroImage) || '/images/hero-workforce.jpg';

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F9FF] via-[#EAF3FF] to-[#F7FAFF] py-16">
      <div className="container-page relative z-10">
        {/* 1. Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#DCEBFF] px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-brand-navy">
            <Handshake className="h-3.5 w-3.5 text-brand-primary" />
            <span>WHY CANDIDATES TRUST US</span>
          </div>

          <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
            Why Choose{' '}
            <span className="text-brand-primary">
              {settings.siteName || 'ALL INTERNATIONAL JOBS'}?
            </span>
          </h2>

          <p className="mt-3 text-sm sm:text-base text-brand-muted leading-relaxed">
            A trusted overseas recruitment platform that connects skilled candidates with genuine international job opportunities.
          </p>
        </div>

        {/* 2. Main Split Layout */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Column — Curved Recruitment Visual */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Soft circular arc behind image */}
              <div
                className="pointer-events-none absolute -top-5 -left-5 h-56 w-56 rounded-full border-2 border-brand-primary/15 bg-brand-primary/5"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -top-3 left-14 z-20 flex items-center gap-1 text-brand-primary/70"
                aria-hidden="true"
              >
                <Plane className="h-5 w-5 -rotate-12" />
              </div>

              <div className="relative overflow-hidden rounded-[38px] border-4 border-white bg-white shadow-2xl aspect-[4/3]">
                <Image
                  src={visualImage}
                  alt="International workforce professionals across construction, hospitality, and technical sectors"
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 92vw, 448px"
                  quality={80}
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right Column — 6 Compact Horizontal Trust Feature Cards */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {items.map((item) => {
                const isWhatsApp =
                  item.icon === 'MessageCircle' ||
                  item.title.toLowerCase().includes('whatsapp');

                return (
                  <div
                    key={item.title}
                    className={`group flex h-full items-start gap-3.5 rounded-[20px] border border-slate-200/70 border-l-4 ${
                      isWhatsApp
                        ? 'border-l-brand-success'
                        : 'border-l-brand-primary'
                    } bg-white p-4 sm:p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover`}
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isWhatsApp
                          ? 'bg-emerald-50 text-brand-success group-hover:bg-brand-success group-hover:text-white'
                          : 'bg-brand-light text-brand-primary group-hover:bg-brand-primary group-hover:text-white'
                      }`}
                    >
                      <DynamicIcon name={item.icon} className="h-5 w-5" />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-[15px] font-extrabold text-brand-navy leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-brand-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
