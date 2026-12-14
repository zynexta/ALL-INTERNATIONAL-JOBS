import React from 'react';
import { getCountryFlagUrl } from '@/lib/utils';

interface CountryFlagProps {
  slug?: string;
  name?: string;
  emoji?: string;
  isoCode?: string;
  flagImage?: string;
  size?: 'xs' | 'sm' | 'md';
}

export const CountryFlag: React.FC<CountryFlagProps> = ({
  slug,
  name,
  emoji = '🌍',
  isoCode,
  flagImage,
  size = 'sm',
}) => {
  const flagUrl = getCountryFlagUrl(slug, name, isoCode, flagImage);
  const sizeClass =
    size === 'xs'
      ? 'h-4 w-4 text-[10px]'
      : size === 'md'
      ? 'h-6 w-6 text-sm'
      : 'h-5 w-5 text-xs';

  return (
    <span
      className={`inline-flex ${sizeClass} shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200/80 bg-brand-bg`}
    >
      {flagUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={flagUrl}
          alt={name ? `${name} flag` : 'Country flag'}
          className="h-full w-full object-cover"
        />
      ) : (
        <span className="leading-none">{emoji}</span>
      )}
    </span>
  );
};
