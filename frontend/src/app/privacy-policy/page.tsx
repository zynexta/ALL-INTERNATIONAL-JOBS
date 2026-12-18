import React from 'react';
import type { Metadata } from 'next';
import { PublicShell } from '@/components/layout/PublicShell';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy for All International Jobs — how we handle contact inquiries and WhatsApp job applications.',
  alternates: {
    canonical: '/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <PublicShell>
      <div className="container-page py-14 max-w-4xl">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 shadow-card space-y-5">
          <h1 className="text-3xl font-extrabold text-brand-navy">Privacy Policy</h1>
          <p className="text-sm text-brand-muted">
            Last updated: {new Date().getFullYear()}
          </p>
          <p className="text-sm leading-relaxed text-brand-text">
            ALL INTERNATIONAL JOBS respects your privacy. Information submitted through our contact form (such as your name, email address, phone number, and message) is used solely to respond to your inquiry and assist with recruitment support.
          </p>
          <p className="text-sm leading-relaxed text-brand-text">
            Job applications are initiated directly by candidates via WhatsApp. We do not sell, rent, or trade your personal contact information to third parties.
          </p>
        </div>
      </div>
    </PublicShell>
  );
}

