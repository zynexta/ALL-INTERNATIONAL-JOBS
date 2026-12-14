import React from 'react';

export const JobCardSkeleton: React.FC = () => (
  <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card animate-pulse">
    <div className="flex items-start gap-4">
      <div className="h-16 w-16 rounded-xl bg-slate-200 shrink-0" />
      <div className="flex-1 space-y-2.5">
        <div className="h-5 w-3/4 rounded bg-slate-200" />
        <div className="h-4 w-1/2 rounded bg-slate-100" />
      </div>
    </div>
    <div className="mt-4 space-y-2">
      <div className="h-4 w-full rounded bg-slate-100" />
      <div className="h-4 w-2/3 rounded bg-slate-100" />
    </div>
    <div className="mt-5 flex items-center justify-between pt-4 border-t border-slate-100">
      <div className="h-5 w-24 rounded bg-slate-200" />
      <div className="h-9 w-28 rounded-lg bg-slate-200" />
    </div>
  </div>
);

