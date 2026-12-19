import React from 'react';
import Link from 'next/link';
import { PublicShell } from '@/components/layout/PublicShell';

export default function NotFound() {
  return (
    <PublicShell>
      <div className="container-page py-20 text-center">
        <div className="mx-auto max-w-lg rounded-3xl border border-blue-100 bg-white p-8 sm:p-10 shadow-card space-y-4">
          <p className="text-xs font-extrabold uppercase tracking-widest text-brand-primary">
            404 — Page Not Found
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-navy">
            This page could not be found
          </h1>
          <p className="text-sm text-brand-muted leading-relaxed">
            The vacancy or page you are looking for may have expired or moved. Explore active
            overseas job opportunities below.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-navy transition-colors"
            >
              Go to Homepage
            </Link>
            <Link
              href="/jobs"
              className="rounded-xl border border-blue-200 bg-brand-light px-5 py-2.5 text-sm font-bold text-brand-navy hover:bg-brand-primary hover:text-white transition-colors"
            >
              Browse All Jobs
            </Link>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}

