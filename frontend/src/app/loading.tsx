import React from 'react';
import {
  CountryCardSkeleton,
  CategoryCardSkeleton,
  JobCardSkeleton,
} from '@/components/ui/Skeleton';

export default function HomeLoading() {
  return (
    <div className="min-h-screen bg-brand-bg animate-pulse">
      {/* Navbar + Hero Skeleton */}
      <div className="h-16 bg-[#042149]" />
      <div className="bg-gradient-to-br from-[#052B59] via-[#07448E] to-[#087FEA] py-20">
        <div className="container-page space-y-5">
          <div className="h-6 w-44 rounded-full bg-white/15" />
          <div className="h-12 w-full max-w-xl rounded-xl bg-white/20" />
          <div className="h-5 w-full max-w-lg rounded-lg bg-white/15" />
          <div className="h-14 w-full max-w-2xl rounded-2xl bg-white/25" />
        </div>
      </div>

      {/* Countries Skeleton */}
      <div className="container-page py-14">
        <div className="h-7 w-64 rounded-lg bg-slate-200 mb-6" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 sm:gap-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <CountryCardSkeleton key={i} />
          ))}
        </div>
      </div>

      {/* Categories Skeleton */}
      <div className="bg-[#DCEBFF]/60 py-14">
        <div className="container-page">
          <div className="h-7 w-64 rounded-lg bg-slate-200 mb-6" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3.5">
            {Array.from({ length: 6 }).map((_, i) => (
              <CategoryCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>

      {/* Latest Jobs Skeleton */}
      <div className="container-page py-14">
        <div className="h-7 w-64 rounded-lg bg-slate-200 mb-6" />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <JobCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

