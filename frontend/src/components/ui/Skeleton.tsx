import React from 'react';

export const JobCardSkeleton: React.FC = () => (
  <div className="flex h-full flex-col justify-between rounded-2xl border border-blue-100 bg-white p-2.5 sm:p-3.5 shadow-card animate-pulse">
    <div>
      <div className="aspect-[4/5] w-full rounded-xl bg-slate-200/80" />
      <div className="mt-2.5 h-4 w-4/5 rounded bg-slate-200" />
      <div className="mt-2 flex items-center gap-1.5">
        <div className="h-5 w-24 rounded-md bg-blue-100/80" />
        <div className="h-5 w-20 rounded-md bg-slate-100" />
      </div>
      <div className="mt-2.5 rounded-xl border border-blue-50 bg-[#F2F7FF] p-2.5 space-y-2">
        <div className="h-3 w-full rounded bg-blue-100/80" />
        <div className="h-3 w-3/4 rounded bg-blue-100/70" />
      </div>
    </div>
    <div className="mt-3 grid grid-cols-2 gap-2">
      <div className="h-8 rounded-lg bg-slate-100" />
      <div className="h-8 rounded-lg bg-emerald-100/70" />
    </div>
  </div>
);

export const CountryCardSkeleton: React.FC = () => (
  <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-card animate-pulse">
    <div className="hidden sm:block aspect-[16/10] w-full bg-slate-200/80" />
    <div className="p-3 sm:p-4 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2.5 flex-1">
        <div className="h-8 w-8 rounded-full bg-slate-200 shrink-0" />
        <div className="space-y-1.5 flex-1">
          <div className="h-3.5 w-24 rounded bg-slate-200" />
          <div className="h-3 w-16 rounded bg-slate-100" />
        </div>
      </div>
      <div className="h-7 w-7 rounded-full bg-blue-100 shrink-0" />
    </div>
  </div>
);

export const CategoryCardSkeleton: React.FC = () => (
  <div className="overflow-hidden rounded-2xl border border-white bg-white shadow-card animate-pulse">
    <div className="aspect-[16/10] w-full bg-slate-200/80" />
    <div className="p-3 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 flex-1">
        <div className="h-7 w-7 rounded-lg bg-blue-100 shrink-0" />
        <div className="space-y-1.5 flex-1">
          <div className="h-3.5 w-20 rounded bg-slate-200" />
          <div className="h-2.5 w-14 rounded bg-slate-100" />
        </div>
      </div>
      <div className="h-6 w-6 rounded-full bg-blue-100 shrink-0" />
    </div>
  </div>
);
