'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  Star,
  Eye,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
} from 'lucide-react';
import { apiClient } from '@/lib/api';
import { Job, PaginationMeta } from '@/types';
import { useToast } from '@/components/ui/ToastProvider';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';
import { CountryFlag } from '@/components/ui/CountryFlag';
import { CustomDropdown } from '@/components/ui/CustomDropdown';
import { formatDate, resolveImageUrl } from '@/lib/utils';

export default function AdminJobsPage() {
  const { showToast } = useToast();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>({
    page: 1,
    limit: 15,
    total: 0,
    totalPages: 0,
  });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);

  const [deleteTarget, setDeleteTarget] = useState<Job | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiClient.get('/admin/jobs', {
        params: {
          page,
          limit: 15,
          ...(search.trim() ? { search: search.trim() } : {}),
          ...(statusFilter ? { status: statusFilter } : {}),
        },
      });
      setJobs(res.data.data || []);
      setMeta(res.data.meta);
    } catch {
      showToast('Failed to load jobs', 'error');
    } finally {
      setLoading(false);
    }
  }, [page, search, statusFilter, showToast]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const handleStatusChange = async (job: Job, newStatus: string) => {
    try {
      await apiClient.patch(`/admin/jobs/${job._id}/status`, { status: newStatus });
      showToast(`Job status changed to ${newStatus}`);
      fetchJobs();
    } catch {
      showToast('Failed to update status', 'error');
    }
  };

  const handleToggleFeatured = async (job: Job) => {
    try {
      await apiClient.patch(`/admin/jobs/${job._id}/featured`, {
        isFeatured: !job.isFeatured,
      });
      showToast(job.isFeatured ? 'Removed from featured' : 'Marked as featured');
      fetchJobs();
    } catch {
      showToast('Failed to update featured status', 'error');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await apiClient.delete(`/admin/jobs/${deleteTarget._id}`);
      showToast('Job deleted successfully');
      setDeleteTarget(null);
      fetchJobs();
    } catch {
      showToast('Failed to delete job', 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-navy">Job Management</h1>
          <p className="text-sm text-brand-muted">
            Create, edit, publish, and manage all overseas job vacancies.
          </p>
        </div>
        <Link
          href="/admin/jobs/new"
          className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-brand-navy"
        >
          <Plus className="h-4 w-4" /> Create Job
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
            placeholder="Search by title, company, city..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm focus:border-brand-primary focus:bg-white focus:outline-none"
          />
        </div>
        <CustomDropdown
          value={statusFilter}
          onChange={(val) => {
            setPage(1);
            setStatusFilter(val);
          }}
          options={[
            { value: '', label: 'All Statuses' },
            { value: 'published', label: 'Published' },
            { value: 'draft', label: 'Draft' },
            { value: 'expired', label: 'Expired' },
          ]}
          ariaLabel="Filter by Status"
          buttonClassName="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-brand-navy hover:bg-white min-w-[160px]"
          menuWidthClass="right-0 w-44"
        />
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-card">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-7 w-7 animate-spin text-brand-primary" />
          </div>
        ) : jobs.length === 0 ? (
          <div className="p-12 text-center text-sm text-brand-muted">
            No jobs match your criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-brand-bg text-xs font-bold uppercase tracking-wider text-brand-navy border-b border-slate-200">
                <tr>
                  <th className="px-5 py-3.5">Poster &amp; Job Title</th>
                  <th className="px-5 py-3.5">Country / Category</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Featured</th>
                  <th className="px-5 py-3.5">Created</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {jobs.map((job) => {
                  const posterThumb = resolveImageUrl(job.posterImage || job.thumbnailImage);
                  const categoryNames =
                    job.categories && job.categories.length > 0
                      ? job.categories.map((c) => c.name).join(', ')
                      : job.category?.name;
                  return (
                  <tr key={job._id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <Link
                          href={`/admin/jobs/${job._id}/edit`}
                          className="flex h-14 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
                        >
                          {posterThumb ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={posterThumb}
                              alt={job.title}
                              className="h-full w-full object-contain"
                            />
                          ) : (
                            <ImageIcon className="h-4 w-4 text-slate-300" />
                          )}
                        </Link>
                        <div className="min-w-0">
                          <p className="font-bold text-brand-navy truncate max-w-[220px]">
                            {job.title}
                          </p>
                          {job.companyName && (
                            <p className="text-xs text-brand-muted truncate max-w-[220px]">
                              {job.companyName}
                            </p>
                          )}
                          {job.jobRoles && job.jobRoles.length > 0 && (
                            <p className="text-[11px] font-medium text-brand-primary truncate max-w-[220px]">
                              {job.jobRoles.length} role{job.jobRoles.length > 1 ? 's' : ''}: {job.jobRoles.slice(0, 2).join(', ')}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="flex items-center gap-2 font-semibold text-brand-text">
                        <CountryFlag
                          slug={job.country?.slug}
                          name={job.country?.name}
                          emoji={job.country?.flag}
                          isoCode={job.country?.isoCode}
                          flagImage={job.country?.flagImage}
                          size="xs"
                        />
                        <span>{job.country?.name}</span>
                      </p>
                      <p className="mt-0.5 text-xs text-brand-muted max-w-[180px] truncate">
                        {categoryNames}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <CustomDropdown
                        value={job.status}
                        onChange={(val) => handleStatusChange(job, val)}
                        options={[
                          { value: 'published', label: 'Published' },
                          { value: 'draft', label: 'Draft' },
                          { value: 'expired', label: 'Expired' },
                        ]}
                        ariaLabel="Change Job Status"
                        buttonClassName={`rounded-lg border px-2.5 py-1 text-xs font-bold uppercase ${
                          job.status === 'published'
                            ? 'border-emerald-200 bg-emerald-50 text-brand-success'
                            : job.status === 'draft'
                            ? 'border-amber-200 bg-amber-50 text-amber-700'
                            : 'border-red-200 bg-red-50 text-red-600'
                        }`}
                        menuWidthClass="left-0 w-36"
                      />
                    </td>
                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => handleToggleFeatured(job)}
                        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                          job.isFeatured
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                        }`}
                      >
                        <Star className="h-3.5 w-3.5" />
                        {job.isFeatured ? 'Featured' : 'Standard'}
                      </button>
                    </td>
                    <td className="px-5 py-4 text-xs text-brand-muted">
                      {formatDate(job.createdAt)}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          href={`/jobs/${job.slug}`}
                          target="_blank"
                          title="Preview Public Page"
                          className="rounded-lg p-2 text-slate-500 hover:bg-brand-light hover:text-brand-primary"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                        <Link
                          href={`/admin/jobs/${job._id}/edit`}
                          title="Edit Job"
                          className="rounded-lg p-2 text-brand-primary hover:bg-brand-light"
                        >
                          <Edit3 className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(job)}
                          title="Delete Job"
                          className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {meta.totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3">
            <span className="text-xs font-semibold text-brand-muted">
              Total: {meta.total} jobs
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="rounded-lg border border-slate-200 p-1.5 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-xs font-bold text-brand-navy">
                {page} / {meta.totalPages}
              </span>
              <button
                type="button"
                disabled={page >= meta.totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="rounded-lg border border-slate-200 p-1.5 disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Job Vacancy"
        description={`Are you sure you want to permanently delete "${deleteTarget?.title}"? This action cannot be undone.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

