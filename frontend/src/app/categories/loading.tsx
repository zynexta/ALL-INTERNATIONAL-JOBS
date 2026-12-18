import React from 'react';
import { CategoryCardSkeleton } from '@/components/ui/Skeleton';

export default function CategoriesLoading() {
  return (
    <div className="min-h-screen bg-brand-bg">
      <div className="bg-brand-navy py-12">
        <div className="container-page space-y-3 animate-pulse">
          <div className="h-8 w-64 rounded-lg bg-white/20" />
          <div className="h-4 w-80 max-w-full rounded bg-white/15" />
        </div>
      </div>

      <div className="container-page py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3.5">
          {Array.from({ length: 12 }).map((_, i) => (
            <CategoryCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

