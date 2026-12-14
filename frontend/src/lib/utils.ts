import { WORLD_COUNTRIES } from '@/lib/worldCountries';

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';

export const resolveImageUrl = (url?: string): string => {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  if (url.startsWith('/uploads/')) {
    return `${BACKEND_URL}${url}`;
  }
  return url;
};

export const formatSalary = (
  min?: number,
  max?: number,
  currency = 'SAR',
  description?: string,
  period?: string
): string => {
  if (description) return description;
  const periodSuffix = period ? ` / ${period === 'Monthly' ? 'Month' : period === 'Daily' ? 'Day' : 'Hour'}` : '';
  if (min && max) return `${currency} ${min.toLocaleString()} – ${max.toLocaleString()}${periodSuffix}`;
  if (min) return `${currency} ${min.toLocaleString()}+${periodSuffix}`;
  if (max) return `Up to ${currency} ${max.toLocaleString()}${periodSuffix}`;
  return 'Competitive Package';
};

export const formatDate = (dateStr?: string): string => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

export const cn = (...classes: (string | undefined | false | null)[]): string => {
  return classes.filter(Boolean).join(' ');
};

const COUNTRY_ISO_MAP: Record<string, string> = {
  'saudi-arabia': 'sa',
  uae: 'ae',
  'united-arab-emirates': 'ae',
  uk: 'gb',
  usa: 'us',
  ...Object.fromEntries(
    WORLD_COUNTRIES.map((c) => [
      c.name.toLowerCase().replace(/\s+/g, '-'),
      c.isoCode,
    ])
  ),
};

export const getCountryFlagUrl = (
  slug?: string,
  name?: string,
  isoCode?: string,
  flagImage?: string
): string => {
  if (flagImage) {
    return resolveImageUrl(flagImage);
  }
  if (isoCode && isoCode.trim()) {
    return `https://flagcdn.com/w80/${isoCode.trim().toLowerCase()}.png`;
  }
  const slugKey = (slug || '').toLowerCase().trim();
  const nameKey = (name || '').toLowerCase().trim().replace(/\s+/g, '-');
  const iso = COUNTRY_ISO_MAP[slugKey] || COUNTRY_ISO_MAP[nameKey];
  if (!iso) return '';
  return `https://flagcdn.com/w80/${iso}.png`;
};


