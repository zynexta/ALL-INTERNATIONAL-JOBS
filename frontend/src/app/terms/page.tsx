import React from 'react';
import type { Metadata } from 'next';
import { PublicShell } from '@/components/layout/PublicShell';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Terms and Conditions for using All International Jobs to explore overseas vacancies and apply via WhatsApp.',
  alternates: {
    canonical: '/terms',
  },
};

export default function TermsPage() {
  return (
    <PublicShell>
      <div className="container-page py-14 max-w-4xl">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 shadow-card space-y-5">
          <h1 className="text-3xl font-extrabold text-brand-navy">Terms & Conditions</h1>
          <p className="text-sm text-brand-muted">
            Last updated: {new Date().getFullYear()}
          </p>
          <p className="text-sm leading-relaxed text-brand-text">
            By accessing ALL INTERNATIONAL JOBS, you agree to use this platform strictly for lawful job discovery and recruitment inquiries. Vacancy details, salaries, and benefits are provided based on employer specifications and are subject to final verification during the recruitment interview.
          </p>
          <p className="text-sm leading-relaxed text-brand-text">
            Candidates are advised to verify all employment terms directly with our official recruitment representatives via our published contact number or WhatsApp.
          </p>
        </div>
      </div>
    </PublicShell>
  );
}

