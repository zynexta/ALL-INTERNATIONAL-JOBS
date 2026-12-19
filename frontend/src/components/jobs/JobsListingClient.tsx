'use client';

import React, { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import axios from 'axios';
import {
  Search,
  SlidersHorizontal,
  X,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Layers,
  Briefcase,
  ArrowUpDown,
} from 'lucide-react';
import { apiClient } from '@/lib/api';
import { Category, Country, Job, PaginationMeta } from '@/types';
import { JobCard } from '@/components/jobs/JobCard';
import { JobCardSkeleton } from '@/components/ui/Skeleton';
import { CustomDropdown, DropdownOption } from '@/components/ui/CustomDropdown';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { getCountryFlagUrl } from '@/lib/utils';

interface JobsListingClientProps {
  countries: Country[];
  categories: Category[];
  initialJobs: Job[];
  initialMeta: PaginationMeta;
  whatsappNumber?: string;
}

export const JobsListingClient: React.FC<JobsListingClientProps> = ({
  countries,
  categories,
  initialJobs,
  initialMeta,
  whatsappNumber,
}) => {
  const searchParams = useSearchParams();
  const searchParamsKey = searchParams.toString();

  const initialSearch = searchParams.get('search') || '';
  const [searchInput, setSearchInput] = useState(initialSearch);
  const [search, setSearch] = useState(initialSearch);
  const [country, setCountry] = useState(searchParams.get('country') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [jobType, setJobType] = useState(searchParams.get('jobType') || '');
  const [badgeFilter, setBadgeFilter] = useState(
    searchParams.get('urgent') === 'true'
      ? 'urgent'
      : searchParams.get('freeRecruitment') === 'true'
      ? 'free'
      : ''
  );
  const [sort, setSort] = useState(searchParams.get('sort') || 'latest');
  const [page, setPage] = useState(Number(searchParams.get('page') || '1'));

  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [meta, setMeta] = useState<PaginationMeta>(initialMeta);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState(false);
  const lastParamsRef = useRef<Record<string, string | number>>({});
  const abortControllerRef = useRef<AbortController | null>(null);
  const isFirstMount = useRef(true);
  const isFirstNavSync = useRef(true);

  useEffect(() => {
    if (isFirstNavSync.current) {
      isFirstNavSync.current = false;
      return;
    }
    const nextSearch = searchParams.get('search') || '';
    setSearchInput(nextSearch);
    setSearch(nextSearch);
    setCountry(searchParams.get('country') || '');
    setCategory(searchParams.get('category') || '');
    setJobType(searchParams.get('jobType') || '');
    setBadgeFilter(
      searchParams.get('urgent') === 'true'
        ? 'urgent'
        : searchParams.get('freeRecruitment') === 'true'
        ? 'free'
        : ''
    );
    setSort(searchParams.get('sort') || 'latest');
    setPage(Number(searchParams.get('page') || '1'));
  }, [searchParamsKey, searchParams]);

  useEffect(() => {
    const trimmedInput = searchInput.trim();
    const trimmedSearch = search.trim();
    if (trimmedInput === trimmedSearch) return;

    const timer = setTimeout(() => {
      setSearch(searchInput);
      setPage(1);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchInput, search]);

  const fetchFilteredJobs = useCallback(
    async (paramsObj: Record<string, string | number>) => {
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      lastParamsRef.current = paramsObj;
      setLoading(true);
      setFetchError(false);
      try {
        const res = await apiClient.get('/jobs', {
          params: paramsObj,
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;
        setJobs(res.data.data || []);
        setMeta(res.data.meta || { page: 1, limit: 12, total: 0, totalPages: 0 });
      } catch (err) {
        if (axios.isCancel(err) || controller.signal.aborted) return;
        setFetchError(true);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    },
    []
  );

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    const paramsObj: Record<string, string | number> = { page, limit: 12, sort };
    if (search.trim()) paramsObj.search = search.trim();
    if (country) paramsObj.country = country;
    if (category) paramsObj.category = category;
    if (jobType) paramsObj.jobType = jobType;
    if (badgeFilter === 'urgent') paramsObj.urgent = 'true';
    if (badgeFilter === 'free') paramsObj.freeRecruitment = 'true';

    const urlParams = new URLSearchParams();
    if (search.trim()) urlParams.set('search', search.trim());
    if (country) urlParams.set('country', country);
    if (category) urlParams.set('category', category);
    if (jobType) urlParams.set('jobType', jobType);
    if (badgeFilter === 'urgent') urlParams.set('urgent', 'true');
    if (badgeFilter === 'free') urlParams.set('freeRecruitment', 'true');
    if (sort && sort !== 'latest') urlParams.set('sort', sort);
    if (page > 1) urlParams.set('page', String(page));

    const qs = urlParams.toString();
    const nextUrl = qs ? `/jobs?${qs}` : '/jobs';
    if (typeof window !== 'undefined' && window.location.pathname + window.location.search !== nextUrl) {
      window.history.replaceState(null, '', nextUrl);
    }

    fetchFilteredJobs(paramsObj);
  }, [search, country, category, jobType, badgeFilter, sort, page, fetchFilteredJobs]);

  const clearFilters = () => {
    setSearchInput('');
    setSearch('');
    setCountry('');
    setCategory('');
    setJobType('');
    setBadgeFilter('');
    setSort('latest');
    setPage(1);
  };

  const countryOptions = useMemo<DropdownOption[]>(
    () => [
      {
        value: '',
        label: 'All Countries',
        icon: (
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-light text-brand-primary">
            <Globe2 className="h-3.5 w-3.5" />
          </span>
        ),
      },
      ...countries.map((c) => {
        const flagUrl = getCountryFlagUrl(c.slug, c.name, c.isoCode, c.flagImage);
        return {
          value: c.slug,
          label: c.name,
          badge: c.jobCount ?? 0,
          icon: (
            <span className="flex h-5 w-5 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-brand-bg">
              {flagUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={flagUrl} alt={c.name} className="h-full w-full object-cover" />
              ) : (
                <span className="text-[10px]">{c.flag}</span>
              )}
            </span>
          ),
        };
      }),
    ],
    [countries]
  );

  const categoryOptions = useMemo<DropdownOption[]>(
    () => [
      {
        value: '',
        label: 'All Categories',
        icon: (
          <span className="flex h-5 w-5 items-center justify-center rounded-lg bg-brand-light text-brand-primary">
            <Layers className="h-3.5 w-3.5" />
          </span>
        ),
      },
      ...categories.map((cat) => ({
        value: cat.slug,
        label: cat.name,
        badge: cat.jobCount ?? 0,
        icon: (
          <span className="flex h-5 w-5 items-center justify-center rounded-lg bg-brand-light text-brand-primary">
            <DynamicIcon name={cat.icon} className="h-3.5 w-3.5" />
          </span>
        ),
      })),
    ],
    [categories]
  );

  const jobTypeOptions: DropdownOption[] = [
    { value: '', label: 'All Job Types' },
    { value: 'Full-Time', label: 'Full-Time' },
    { value: 'Contract', label: 'Contract' },
    { value: 'Part-Time', label: 'Part-Time' },
    { value: 'Temporary', label: 'Temporary' },
    { value: 'Project-Based', label: 'Project-Based' },
  ];

  const sortOptions: DropdownOption[] = [
    { value: 'latest', label: 'Latest First' },
    { value: 'featured', label: 'Featured First' },
    { value: 'salary_high', label: 'Highest Salary' },
  ];

  const badgeOptions: DropdownOption[] = [
    { value: '', label: 'All Openings' },
    { value: 'urgent', label: 'Urgent Hiring' },
    { value: 'free', label: 'Free Recruitment' },
  ];

  const hasActiveFilters = Boolean(searchInput || country || category || jobType || badgeFilter);

  return (
    <div className="container-page py-10">
      {/* Filter Panel */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-card mb-8">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2 text-sm font-bold text-brand-navy">
            <SlidersHorizontal className="h-4 w-4 text-brand-primary" />
            Filter Vacancies
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 hover:text-red-700"
            >
              <X className="h-3.5 w-3.5" />
              Clear Filters
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search job title, company, city..."
              aria-label="Search job title, company, or city"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-9 py-2.5 text-sm text-brand-text focus:border-brand-primary focus:bg-white focus:outline-none"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => {
                  setSearchInput('');
                  setSearch('');
                  setPage(1);
                }}
                aria-label="Clear search text"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <CustomDropdown
            value={country}
            onChange={(val) => {
              setCountry(val);
              setPage(1);
            }}
            options={countryOptions}
            placeholder="All Countries"
            ariaLabel="Filter by Country"
          />

          <CustomDropdown
            value={category}
            onChange={(val) => {
              setCategory(val);
              setPage(1);
            }}
            options={categoryOptions}
            placeholder="All Categories"
            ariaLabel="Filter by Category"
          />

          <CustomDropdown
            value={jobType}
            onChange={(val) => {
              setJobType(val);
              setPage(1);
            }}
            options={jobTypeOptions}
            placeholder="All Job Types"
            ariaLabel="Filter by Job Type"
            leadingIcon={<Briefcase className="h-4 w-4 text-brand-primary shrink-0" />}
            menuWidthClass="left-0 right-0 sm:right-auto sm:w-52"
          />

          <div>
            <CustomDropdown
              value={badgeFilter}
              onChange={(val) => {
                setBadgeFilter(val);
                setPage(1);
              }}
              options={badgeOptions}
              placeholder="All Openings"
              ariaLabel="Filter by Opening Type"
              menuWidthClass="left-0 right-0 sm:right-auto sm:w-52"
            />
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <p className="text-sm font-semibold text-brand-muted">
          Showing <span className="font-extrabold text-brand-navy">{meta.total}</span>{' '}
          {meta.total === 1 ? 'vacancy' : 'vacancies'}
        </p>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-brand-muted">Sort by:</span>
          <CustomDropdown
            value={sort}
            onChange={(val) => {
              setSort(val);
              setPage(1);
            }}
            options={sortOptions}
            ariaLabel="Sort Jobs"
            leadingIcon={<ArrowUpDown className="h-3.5 w-3.5 text-brand-primary shrink-0" />}
            buttonClassName="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-brand-navy hover:bg-brand-light/40"
            menuWidthClass="right-0 w-48"
          />
        </div>
      </div>

      {/* Non-blocking API error banner */}
      {fetchError && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs sm:text-sm text-amber-900">
          <span className="font-semibold">
            Unable to refresh job listings right now. Showing previously loaded results.
          </span>
          <button
            type="button"
            onClick={() => fetchFilteredJobs(lastParamsRef.current)}
            className="rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-amber-700 transition-colors"
          >
            Retry
          </button>
        </div>
      )}

      {/* Jobs Grid */}
      {loading ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <JobCardSkeleton key={idx} />
          ))}
        </div>
      ) : jobs.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-12 text-center shadow-card space-y-6">
          <div>
            <h2 className="text-xl font-extrabold text-brand-navy">
              {hasActiveFilters
                ? 'No vacancies match your current filters'
                : 'No active job vacancies are currently listed'}
            </h2>
            <p className="mt-2 max-w-xl mx-auto text-sm text-brand-muted leading-relaxed">
              {hasActiveFilters
                ? 'Try clearing or adjusting your search keywords, country, or category filters to see all available overseas opportunities.'
                : 'New international job openings across Gulf countries, Europe, and other destinations are updated regularly. Explore destinations below or contact our recruitment desk directly.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-navy transition-colors"
              >
                Reset All Filters
              </button>
            )}
            <Link
              href="/countries"
              className="rounded-xl border border-blue-200 bg-brand-light px-5 py-2.5 text-sm font-bold text-brand-navy hover:bg-brand-primary hover:text-white transition-colors"
            >
              Browse Countries
            </Link>
            <Link
              href="/categories"
              className="rounded-xl border border-blue-200 bg-white px-5 py-2.5 text-sm font-bold text-brand-navy hover:bg-brand-light transition-colors"
            >
              Browse Categories
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {jobs.map((job) => (
              <JobCard key={job._id} job={job} whatsappNumber={whatsappNumber} />
            ))}
          </div>

          {/* Pagination */}
          {meta.totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              <button
                type="button"
                disabled={meta.page <= 1}
                onClick={() => setPage(meta.page - 1)}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-bold text-brand-navy disabled:opacity-40 hover:bg-brand-light"
              >
                <ChevronLeft className="h-4 w-4" /> Prev
              </button>
              <span className="px-4 text-sm font-semibold text-brand-muted">
                Page {meta.page} of {meta.totalPages}
              </span>
              <button
                type="button"
                disabled={meta.page >= meta.totalPages}
                onClick={() => setPage(meta.page + 1)}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-bold text-brand-navy disabled:opacity-40 hover:bg-brand-light"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
