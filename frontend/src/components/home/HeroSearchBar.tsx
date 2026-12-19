'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, ChevronDown, Globe2, Check } from 'lucide-react';
import { Country } from '@/types';
import { getCountryFlagUrl } from '@/lib/utils';

interface HeroSearchBarProps {
  countries: Country[];
  onDropdownToggle?: (open: boolean) => void;
}

export const HeroSearchBar: React.FC<HeroSearchBarProps> = ({
  countries,
  onDropdownToggle,
}) => {
  const router = useRouter();
  const [keyword, setKeyword] = useState('');
  const [countrySlug, setCountrySlug] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const setOpenState = (next: boolean) => {
    setMenuOpen(next);
    onDropdownToggle?.(next);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenState(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenState(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword.trim()) params.set('search', keyword.trim());
    if (countrySlug) params.set('country', countrySlug);
    const qs = params.toString();
    router.push(qs ? `/jobs?${qs}` : '/jobs');
  };

  const selectedCountry = countries.find((c) => c.slug === countrySlug);
  const selectedFlagUrl = selectedCountry
    ? getCountryFlagUrl(
        selectedCountry.slug,
        selectedCountry.name,
        selectedCountry.isoCode,
        selectedCountry.flagImage
      )
    : '';

  return (
    <form
      onSubmit={handleSearch}
      className="w-full max-w-2xl rounded-2xl bg-white p-1.5 sm:p-2 shadow-[0_20px_45px_rgba(4,30,66,0.35)] relative"
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
        <div className="flex flex-1 items-center gap-2.5 px-3.5 py-2.5">
          <Search className="h-4 w-4 text-slate-400 shrink-0" />
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Search job title or keyword (e.g. Driver, Engineer)"
            className="w-full bg-transparent text-sm font-medium text-brand-text placeholder:text-slate-500 focus:outline-none"
          />
        </div>

        <div className="hidden sm:block h-7 w-px bg-slate-200" aria-hidden="true" />

        {/* Custom Country Dropdown */}
        <div ref={dropdownRef} className="relative sm:w-44">
          <button
            type="button"
            aria-expanded={menuOpen}
            onClick={() => setOpenState(!menuOpen)}
            className="flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-brand-text hover:bg-slate-50 transition-colors focus:outline-none"
          >
            <span className="flex items-center gap-2 min-w-0">
              {selectedCountry && selectedFlagUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={selectedFlagUrl}
                  alt={selectedCountry.name}
                  className="h-4 w-4 rounded-full object-cover shrink-0 border border-slate-200"
                />
              ) : (
                <MapPin className="h-4 w-4 text-brand-primary shrink-0" />
              )}
              <span className="truncate">
                {selectedCountry ? selectedCountry.name : 'All Countries'}
              </span>
            </span>
            <ChevronDown
              className={`h-4 w-4 text-slate-400 shrink-0 transition-transform duration-150 ${
                menuOpen ? 'rotate-180 text-brand-primary' : ''
              }`}
            />
          </button>

          {menuOpen && (
            <div className="absolute left-0 right-0 sm:right-auto sm:w-64 top-full mt-3 z-50 rounded-2xl border border-blue-100 bg-white p-2 shadow-2xl">
              <div className="max-h-64 overflow-y-auto space-y-0.5">
                <button
                  type="button"
                  onClick={() => {
                    setCountrySlug('');
                    setOpenState(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                    countrySlug === ''
                      ? 'bg-brand-light text-brand-primary font-bold'
                      : 'text-brand-navy hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-light text-brand-primary">
                      <Globe2 className="h-3.5 w-3.5" />
                    </span>
                    All Countries
                  </span>
                  {countrySlug === '' && <Check className="h-4 w-4 text-brand-primary" />}
                </button>

                {countries.map((c) => {
                  const flagUrl = getCountryFlagUrl(
                    c.slug,
                    c.name,
                    c.isoCode,
                    c.flagImage
                  );
                  const isSelected = countrySlug === c.slug;
                  return (
                    <button
                      key={c._id}
                      type="button"
                      onClick={() => {
                        setCountrySlug(c.slug);
                        setOpenState(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                        isSelected
                          ? 'bg-brand-light text-brand-primary font-bold'
                          : 'text-brand-text hover:bg-brand-light/60 hover:text-brand-primary'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-brand-bg">
                          {flagUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={flagUrl}
                              alt={c.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <span className="text-xs">{c.flag}</span>
                          )}
                        </span>
                        <span className="truncate">{c.name}</span>
                      </span>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-brand-muted">
                        {c.jobCount ?? 0}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0878E8] to-[#2F8FF5] px-6 py-3 text-sm font-bold text-white shadow-[0_6px_18px_rgba(8,120,232,0.4)] hover:from-[#073B78] hover:to-[#0878E8] transition-all shrink-0"
        >
          <Search className="h-4 w-4" />
          <span>Search Jobs</span>
        </button>
      </div>
    </form>
  );
};

