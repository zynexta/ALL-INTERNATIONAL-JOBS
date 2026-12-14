'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { Star, Loader2, Save } from 'lucide-react';
import { apiClient } from '@/lib/api';
import { Job } from '@/types';
import { CountryFlag } from '@/components/ui/CountryFlag';
import { useToast } from '@/components/ui/ToastProvider';

export default function AdminFeaturedJobsPage() {
  const { showToast } = useToast();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  const loadJobs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiClient.get('/admin/jobs', { params: { limit: 100 } });
      setJobs(res.data.data || []);
    } catch {
      showToast('Failed to load jobs', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  const updateFeatured = async (
    job: Job,
    updates: {
      isFeatured: boolean;
      displayOrder?: number;
      featuredStartDate?: string | null;
      featuredEndDate?: string | null;
    }
  ) => {
    try {
      await apiClient.patch(`/admin/jobs/${job._id}/featured`, updates);
      showToast(`Updated featured settings for "${job.title}"`);
      loadJobs();
    } catch {
      showToast('Failed to update featured settings', 'error');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <Loader2 className="h-7 w-7 animate-spin text-brand-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-brand-navy">Featured Jobs Management</h1>
        <p className="text-sm text-brand-muted">
          Control which vacancies are highlighted, their display priority, and optional schedule dates.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-brand-bg text-xs font-bold uppercase text-brand-navy border-b border-slate-200">
              <tr>
                <th className="px-5 py-3.5">Job</th>
                <th className="px-5 py-3.5">Featured</th>
                <th className="px-5 py-3.5">Priority Order</th>
                <th className="px-5 py-3.5">Start Date</th>
                <th className="px-5 py-3.5">End Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {jobs.map((job) => (
                <FeaturedRow key={job._id} job={job} onSave={updateFeatured} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const FeaturedRow: React.FC<{
  job: Job;
  onSave: (
    job: Job,
    updates: {
      isFeatured: boolean;
      displayOrder?: number;
      featuredStartDate?: string | null;
      featuredEndDate?: string | null;
    }
  ) => void;
}> = ({ job, onSave }) => {
  const [isFeatured, setIsFeatured] = useState(job.isFeatured);
  const [displayOrder, setDisplayOrder] = useState(job.displayOrder ?? 0);
  const [startDate, setStartDate] = useState(
    job.featuredStartDate ? job.featuredStartDate.slice(0, 10) : ''
  );
  const [endDate, setEndDate] = useState(
    job.featuredEndDate ? job.featuredEndDate.slice(0, 10) : ''
  );

  return (
    <tr className="hover:bg-slate-50/70">
      <td className="px-5 py-4">
        <p className="font-bold text-brand-navy">{job.title}</p>
        <p className="mt-0.5 flex items-center gap-1.5 text-xs text-brand-muted">
          <CountryFlag
            slug={job.country?.slug}
            name={job.country?.name}
            emoji={job.country?.flag}
            isoCode={job.country?.isoCode}
            flagImage={job.country?.flagImage}
            size="xs"
          />
          <span>
            {job.country?.name} • {job.status}
          </span>
        </p>
      </td>
      <td className="px-5 py-4">
        <button
          type="button"
          onClick={() => setIsFeatured((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${
            isFeatured
              ? 'bg-amber-100 text-amber-800'
              : 'bg-slate-100 text-slate-500'
          }`}
        >
          <Star className="h-3.5 w-3.5" />
          {isFeatured ? 'Featured' : 'Not Featured'}
        </button>
      </td>
      <td className="px-5 py-4">
        <input
          type="number"
          min={0}
          value={displayOrder}
          onChange={(e) => setDisplayOrder(Number(e.target.value))}
          className="w-20 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-bold"
        />
      </td>
      <td className="px-5 py-4">
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
        />
      </td>
      <td className="px-5 py-4">
        <div className="flex items-center gap-2">
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
          />
          <button
            type="button"
            onClick={() =>
              onSave(job, {
                isFeatured,
                displayOrder,
                featuredStartDate: startDate || null,
                featuredEndDate: endDate || null,
              })
            }
            className="inline-flex items-center gap-1 rounded-lg bg-brand-primary px-3 py-1.5 text-xs font-bold text-white hover:bg-brand-navy"
          >
            <Save className="h-3.5 w-3.5" /> Save
          </button>
        </div>
      </td>
    </tr>
  );
};

