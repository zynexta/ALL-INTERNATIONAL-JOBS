import React from 'react';

export default function JobDetailLoading() {
  return (
    <div className="min-h-screen bg-brand-bg animate-pulse">
      <div className="bg-brand-navy py-10">
        <div className="container-page space-y-3">
          <div className="h-4 w-28 rounded bg-white/20" />
          <div className="h-9 w-80 max-w-full rounded-lg bg-white/20" />
          <div className="h-5 w-56 rounded bg-white/15" />
        </div>
      </div>

      <div className="container-page py-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-6">
          <div className="aspect-[4/5] max-h-[540px] w-full rounded-2xl bg-slate-200" />
          <div className="h-40 rounded-2xl bg-white border border-slate-200" />
        </div>
        <div className="lg:col-span-4">
          <div className="h-72 rounded-2xl bg-white border border-blue-100" />
        </div>
      </div>
    </div>
  );
}

