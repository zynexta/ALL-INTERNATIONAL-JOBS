'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Category } from '@/types';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { resolveImageUrl } from '@/lib/utils';

interface CategoryCardProps {
  category: Category;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  const imgUrl = resolveImageUrl(category.image);
  const [imgError, setImgError] = useState(false);

  const count = category.jobCount ?? 0;
  const countLabel = count === 1 ? '1 Vacancy' : `${count} Vacancies`;

  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border-2 border-white ring-1 ring-slate-200/80 bg-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:ring-brand-primary/40 hover:shadow-card-hover focus:outline-none focus:ring-2 focus:ring-brand-primary/40"
    >
      {/* Top Cover Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-light/40">
        {imgUrl && !imgError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imgUrl}
            alt={category.name}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-light to-blue-100 text-brand-primary/50">
            <DynamicIcon name={category.icon} className="h-8 w-8" />
          </div>
        )}
      </div>

      {/* Bottom Heading & Vacancies Area */}
      <div className="flex flex-1 items-center justify-between gap-2 px-3 py-2.5 bg-white">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-light text-brand-primary transition-colors group-hover:bg-brand-primary group-hover:text-white">
            <DynamicIcon name={category.icon} className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0">
            <h3 className="truncate text-xs sm:text-[13px] font-extrabold text-brand-navy group-hover:text-brand-primary transition-colors">
              {category.name}
            </h3>
            <p className="truncate text-[11px] font-semibold text-brand-muted">
              {countLabel}
            </p>
          </div>
        </div>

        <span
          className="hidden sm:flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand-primary transition-colors group-hover:bg-brand-primary group-hover:text-white"
          aria-hidden="true"
        >
          <ArrowRight className="h-3 w-3" />
        </span>
      </div>
    </Link>
  );
};
