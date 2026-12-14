import React from 'react';
import { Layers } from 'lucide-react';
import { WebsiteSettings } from '@/types';
import { DynamicIcon } from '@/components/ui/DynamicIcon';

interface HowToApplySectionProps {
  settings: WebsiteSettings;
}

const StepIllustration: React.FC<{ stepNumber: number; fallbackIcon?: string }> = ({
  stepNumber,
  fallbackIcon,
}) => {
  if (stepNumber === 1) {
    return (
      <svg viewBox="0 0 120 84" className="h-20 w-28" fill="none" aria-hidden="true">
        <rect x="20" y="12" width="68" height="46" rx="6" fill="#EAF3FF" stroke="#073B78" strokeWidth="2.5" />
        <rect x="26" y="18" width="56" height="34" rx="3" fill="#60A5FA" fillOpacity="0.35" />
        <path d="M12 60H96L90 68H18L12 60Z" fill="#2F8FF5" stroke="#073B78" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="54" cy="35" r="10" fill="#0878E8" fillOpacity="0.2" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="80" cy="52" r="14" fill="#FFFFFF" stroke="#073B78" strokeWidth="2.5" />
        <circle cx="80" cy="52" r="8" fill="#EAF3FF" />
        <path d="M90 62L101 73" stroke="#073B78" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (stepNumber === 2) {
    return (
      <svg viewBox="0 0 120 84" className="h-20 w-28" fill="none" aria-hidden="true">
        <rect x="34" y="12" width="52" height="62" rx="7" fill="#FFFFFF" stroke="#0878E8" strokeWidth="2.8" />
        <rect x="48" y="6" width="24" height="10" rx="4" fill="#0878E8" />
        <circle cx="46" cy="30" r="4" fill="#08A957" />
        <path d="M44 30L45.5 31.5L48.5 28.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="55" y="28" width="22" height="4" rx="2" fill="#CBD5E1" />
        <circle cx="46" cy="44" r="4" fill="#08A957" />
        <path d="M44 44L45.5 45.5L48.5 42.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="55" y="42" width="22" height="4" rx="2" fill="#CBD5E1" />
        <circle cx="46" cy="58" r="4" fill="#08A957" />
        <path d="M44 58L45.5 59.5L48.5 56.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="55" y="56" width="18" height="4" rx="2" fill="#CBD5E1" />
      </svg>
    );
  }

  if (stepNumber === 3) {
    return (
      <svg viewBox="0 0 120 84" className="h-20 w-28" fill="none" aria-hidden="true">
        <rect x="28" y="16" width="46" height="54" rx="6" fill="#EAF3FF" stroke="#93C5FD" strokeWidth="1.8" transform="rotate(-6 28 16)" />
        <rect x="34" y="12" width="46" height="56" rx="6" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="2" />
        <rect x="42" y="21" width="14" height="16" rx="3" fill="#DBEAFE" />
        <circle cx="49" cy="26" r="3" fill="#0878E8" />
        <path d="M44 34C45 31.5 53 31.5 54 34" fill="#0878E8" />
        <rect x="60" y="23" width="12" height="3.5" rx="1.75" fill="#93C5FD" />
        <rect x="60" y="30" width="10" height="3.5" rx="1.75" fill="#CBD5E1" />
        <rect x="42" y="44" width="30" height="3.5" rx="1.75" fill="#CBD5E1" />
        <rect x="42" y="52" width="24" height="3.5" rx="1.75" fill="#CBD5E1" />
        {/* WhatsApp Green Circle */}
        <circle cx="80" cy="56" r="15" fill="#08A957" stroke="#FFFFFF" strokeWidth="2.5" />
        <path
          d="M75.5 51.5C75.8 50.8 76.2 50.8 76.6 50.8H77.4C77.7 50.8 78 51 78.1 51.4L78.8 53C78.9 53.3 78.8 53.6 78.6 53.8L78 54.4C78.7 55.7 79.8 56.8 81.1 57.5L81.7 56.9C81.9 56.7 82.2 56.6 82.5 56.7L84.1 57.4C84.5 57.5 84.7 57.8 84.7 58.1V58.9C84.7 59.3 84.5 59.7 83.9 60C83.1 60.4 81.2 60.4 78.8 58.1C76.5 55.8 76.1 53.9 75.5 51.5Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  return <DynamicIcon name={fallbackIcon} className="h-10 w-10 text-brand-primary" />;
};

export const HowToApplySection: React.FC<HowToApplySectionProps> = ({ settings }) => {
  const steps = settings.howToApplySteps || [];

  return (
    <section className="bg-gradient-to-b from-[#DCEBFF] to-[#CFE3FF] py-16">
      <div className="container-page">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-brand-primary shadow-sm">
            <Layers className="h-3.5 w-3.5" />
            <span>SIMPLE APPLICATION PROCESS</span>
          </div>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-brand-navy">
            How to{' '}
            <span className="relative inline-block text-brand-primary">
              Apply?
              <span
                className="absolute -bottom-1 left-0 right-0 h-1 rounded-full bg-brand-primary/35"
                aria-hidden="true"
              />
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Apply for verified overseas job opportunities in three quick, straightforward steps.
          </p>
        </div>

        {/* 3-Step Cards with Dashed Curved Arrows */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8 items-stretch">
          {steps.map((step, index) => {
            const numLabel = String(step.stepNumber).padStart(2, '0');
            return (
              <div key={step.stepNumber} className="relative flex flex-col">
                {/* Dashed Curved Connector Arrow between cards on desktop */}
                {index < steps.length - 1 && (
                  <div
                    className="hidden md:flex pointer-events-none absolute top-1/2 -right-7 -translate-y-1/2 z-20 items-center justify-center"
                    aria-hidden="true"
                  >
                    <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
                      <path
                        d="M2 14C8 6 18 6 24 12"
                        stroke="#0878E8"
                        strokeWidth="2"
                        strokeDasharray="3 3"
                        strokeLinecap="round"
                      />
                      <path
                        d="M20 13L25 13L24 8"
                        stroke="#0878E8"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}

                <div className="relative flex flex-1 flex-col items-center text-center rounded-2xl border border-blue-100/90 bg-white p-7 pt-9 shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover overflow-hidden">
                  {/* Top-Left Corner Number Badge */}
                  <span className="absolute top-0 left-0 rounded-br-2xl bg-gradient-to-br from-brand-primary to-brand-secondary px-4 py-1.5 text-sm font-extrabold text-white shadow-sm">
                    {numLabel}
                  </span>

                  {/* Illustration */}
                  <div className="flex h-24 items-center justify-center">
                    <StepIllustration
                      stepNumber={step.stepNumber}
                      fallbackIcon={step.icon}
                    />
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold text-brand-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
