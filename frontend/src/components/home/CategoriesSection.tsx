import React from 'react';
import Link from 'next/link';
import { ArrowRight, Layers } from 'lucide-react';
import { Category } from '@/types';
import { CategoryCard } from '@/components/categories/CategoryCard';

interface CategoriesSectionProps {
  categories: Category[];
}

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({ categories }) => {
  return (
    <section className="py-14 bg-gradient-to-b from-[#DCEBFF] to-[#CFE3FF]">
      <div className="container-page">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-brand-primary shadow-sm">
              <Layers className="h-3.5 w-3.5" />
              <span>SPECIALIZED TRADES &amp; ROLES</span>
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-brand-navy">
              Browse Jobs by{' '}
              <span className="text-brand-primary">Category</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Find the right overseas job opportunity from a wide range of categories.
            </p>
          </div>

          <Link
            href="/categories"
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl border border-brand-primary/30 bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-brand-navy shadow-sm hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all shrink-0"
          >
            All Categories
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Category Grid: 6 cols xl, 4 cols lg, 3 cols md, 2 cols mobile */}
        {categories.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-brand-bg p-10 text-center">
            <p className="text-sm font-medium text-brand-muted">
              No active job categories available right now.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3.5">
            {categories.slice(0, 12).map((cat) => (
              <CategoryCard key={cat._id} category={cat} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
