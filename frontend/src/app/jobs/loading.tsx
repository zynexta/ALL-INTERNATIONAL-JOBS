import React from 'react';
import { JobCardSkeleton } from '@/components/ui/Skeleton';

export default function JobsLoading() {
  return (
    <div className="min-h-screen bg-brand-bg">
      <div className="bg-brand-navy py-12">
        <div className="container-page space-y-3 animate-pulse">
          <div className="h-8 w-64 rounded-lg bg-white/20" />
          <div className="h-4 w-96 max-w-full rounded bg-white/15" />
        </div>
      </div>

      <div className="container-page py-10">
        <div className="mb-8 h-24 rounded-2xl border border-slate-200 bg-white p-5 animate-pulse" />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <JobCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

