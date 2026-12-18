import React from 'react';
import { CountryCardSkeleton } from '@/components/ui/Skeleton';

export default function CountriesLoading() {
  return (
    <div className="min-h-screen bg-brand-bg">
      <div className="bg-brand-navy py-12">
        <div className="container-page space-y-3 animate-pulse">
          <div className="h-8 w-64 rounded-lg bg-white/20" />
          <div className="h-4 w-80 max-w-full rounded bg-white/15" />
        </div>
      </div>

      <div className="container-page py-12">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 sm:gap-5">
          {Array.from({ length: 10 }).map((_, i) => (
            <CountryCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

