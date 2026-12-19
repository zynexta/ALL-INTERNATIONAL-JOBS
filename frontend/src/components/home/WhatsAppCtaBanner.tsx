import React from 'react';
import Image from 'next/image';
import { Phone, FileText, ArrowRight } from 'lucide-react';
import { WebsiteSettings } from '@/types';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { buildGeneralWhatsAppUrl } from '@/lib/whatsapp';

interface WhatsAppCtaBannerProps {
  settings: WebsiteSettings;
}

export const WhatsAppCtaBanner: React.FC<WhatsAppCtaBannerProps> = ({ settings }) => {
  const whatsappUrl = buildGeneralWhatsAppUrl(
    settings.whatsappNumber,
    'Hello, I am ready to apply for an international job vacancy. Please guide me with the next steps.'
  );

  const heading = settings.whatsappCtaHeading || 'Apply Now via WhatsApp';
  const headingWords = heading.trim().split(' ');
  const lastWord = headingWords.length > 1 ? headingWords.pop() : '';
  const mainHeading = headingWords.join(' ');

  return (
    <section className="py-14 bg-white">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[28px] bg-[#041E42] px-6 py-8 sm:px-10 sm:py-10 text-white shadow-2xl border-2 border-white ring-1 ring-blue-100">
          {/* Glowing Blue Wave Background Image */}
          <Image
            src="/images/whatsapp-cta-bg.jpg"
            alt=""
            aria-hidden="true"
            fill
            loading="lazy"
            sizes="100vw"
            quality={75}
            className="pointer-events-none object-cover object-center"
          />

          {/* Subtle Left Scrim for Text Legibility */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#041E42]/55 via-[#073B78]/20 to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Left Copy & Document Checklist */}
            <div className="lg:col-span-6 text-center lg:text-left space-y-3.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-blue-50 backdrop-blur-sm">
                <WhatsAppIcon className="h-3.5 w-3.5 text-[#4ADE80]" />
                Direct WhatsApp Application
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                {mainHeading}{' '}
                {lastWord && <span className="text-[#4ADE80]">{lastWord}</span>}
              </h2>

              <p className="text-sm sm:text-base text-blue-100/95 leading-relaxed max-w-xl mx-auto lg:mx-0">
                {settings.whatsappCtaDescription}
              </p>

              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] sm:text-xs font-semibold text-blue-50 backdrop-blur-sm">
                <FileText className="h-3.5 w-3.5 text-[#7CC4FF] shrink-0" />
                <span>
                  {settings.whatsappApplicationNote ||
                    'Send your CV, licence copy, full-size photo, and passport copy in a single PDF through WhatsApp.'}
                </span>
              </div>
            </div>

            {/* Center 3D Phone + WhatsApp + CV Illustration */}
            <div className="lg:col-span-3 flex justify-center">
              <Image
                src="/images/whatsapp-phone-3d.png"
                alt="Send your CV and documents via WhatsApp"
                width={320}
                height={320}
                loading="lazy"
                sizes="(max-width: 640px) 176px, 208px"
                quality={80}
                className="h-44 sm:h-52 w-auto object-contain drop-shadow-[0_18px_28px_rgba(4,30,66,0.45)]"
              />
            </div>

            {/* Right Glassmorphic Action Card */}
            <div className="lg:col-span-3 flex justify-center lg:justify-end">
              <div className="w-full max-w-xs rounded-2xl border border-white/30 bg-white/15 p-5 backdrop-blur-md shadow-xl text-center">
                <p className="text-[11px] font-bold uppercase tracking-wider text-blue-100">
                  Official Recruitment Desk
                </p>

                <a
                  href={`tel:${(settings.contactPhone || '+91 8301067734').replace(/\s+/g, '')}`}
                  className="mt-2 inline-flex items-center justify-center gap-2.5 text-lg sm:text-xl font-extrabold text-white hover:text-[#7CC4FF] transition-colors"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-white shadow-sm">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>{settings.contactPhone || '+91 8301067734'}</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-success px-5 py-3 text-sm font-extrabold text-white shadow-[0_10px_24px_rgba(8,169,87,0.4)] transition-all hover:scale-[1.02] hover:bg-emerald-500"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>Apply via WhatsApp</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
