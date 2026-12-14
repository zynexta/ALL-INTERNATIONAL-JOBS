'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Briefcase,
  CheckCircle2,
  FileEdit,
  Clock,
  Star,
  Globe2,
  Tags,
  Mail,
  Plus,
  ArrowRight,
  Loader2,
} from 'lucide-react';
import { apiClient } from '@/lib/api';
import { DashboardStats } from '@/types';
import { CountryFlag } from '@/components/ui/CountryFlag';
import { formatDate } from '@/lib/utils';

export default function AdminOverviewPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get('/admin/dashboard/stats')
      .then((res) => setStats(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading || !stats) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-brand-primary" />
      </div>
    );
  }

  const cards = [
    { label: 'Total Jobs', value: stats.counts.totalJobs, icon: Briefcase, color: 'bg-brand-light text-brand-primary' },
    { label: 'Published Jobs', value: stats.counts.publishedJobs, icon: CheckCircle2, color: 'bg-emerald-50 text-brand-success' },
    { label: 'Draft Jobs', value: stats.counts.draftJobs, icon: FileEdit, color: 'bg-amber-50 text-amber-600' },
    { label: 'Expired Jobs', value: stats.counts.expiredJobs, icon: Clock, color: 'bg-red-50 text-red-600' },
    { label: 'Featured Jobs', value: stats.counts.featuredJobs, icon: Star, color: 'bg-blue-50 text-brand-navy' },
    { label: 'Total Countries', value: stats.counts.totalCountries, icon: Globe2, color: 'bg-brand-light text-brand-primary' },
    { label: 'Total Categories', value: stats.counts.totalCategories, icon: Tags, color: 'bg-brand-light text-brand-primary' },
    { label: 'New Messages', value: stats.counts.unreadMessages, icon: Mail, color: 'bg-emerald-50 text-brand-success' },
  ];

  const maxCountryCount = Math.max(1, ...stats.jobsByCountry.map((c) => c.count));

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-navy">Dashboard Overview</h1>
          <p className="text-sm text-brand-muted">
            Monitor vacancies, destinations, categories, and incoming candidate inquiries.
          </p>
        </div>
        <Link
          href="/admin/jobs/new"
          className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-brand-navy transition-colors"
        >
          <Plus className="h-4 w-4" /> Post New Job
        </Link>
      </div>

      {/* Stat Cards (Same size, frosted glassmorphism) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="flex items-center gap-4 rounded-2xl border border-white/80 bg-white/65 backdrop-blur-xl p-5 shadow-[0_10px_30px_rgba(7,59,120,0.07)] transition-all hover:bg-white/85 hover:shadow-[0_14px_34px_rgba(8,120,232,0.12)]"
            >
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/70 shadow-sm ${card.color}`}>
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-extrabold text-brand-navy">{card.value}</p>
                <p className="text-xs font-semibold text-brand-muted">{card.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Jobs by Country Chart */}
        <div className="lg:col-span-5 rounded-2xl border border-white/80 bg-white/65 backdrop-blur-xl p-6 shadow-[0_10px_30px_rgba(7,59,120,0.07)]">
          <h2 className="text-base font-extrabold text-brand-navy mb-4">
            Published Jobs by Country
          </h2>
          {stats.jobsByCountry.length === 0 ? (
            <p className="text-sm text-brand-muted">No published jobs yet.</p>
          ) : (
            <div className="space-y-4">
              {stats.jobsByCountry.map((item) => (
                <div key={item._id}>
                  <div className="flex items-center justify-between text-xs font-bold text-brand-navy mb-1.5">
                    <span className="inline-flex items-center gap-2">
                      <CountryFlag
                        slug={item.slug}
                        name={item.name}
                        emoji={item.flag}
                        isoCode={item.isoCode}
                        flagImage={item.flagImage}
                        size="xs"
                      />
                      {item.name}
                    </span>
                    <span>{item.count}</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-brand-primary"
                      style={{ width: `${(item.count / maxCountryCount) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Jobs */}
        <div className="lg:col-span-7 rounded-2xl border border-white/80 bg-white/65 backdrop-blur-xl p-6 shadow-[0_10px_30px_rgba(7,59,120,0.07)]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-extrabold text-brand-navy">Recent Job Postings</h2>
            <Link
              href="/admin/jobs"
              className="inline-flex items-center gap-1 text-xs font-bold text-brand-primary hover:underline"
            >
              Manage All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {stats.recentJobs.map((job) => (
              <div key={job._id} className="flex items-center justify-between gap-4 py-3">
                <div className="min-w-0">
                  <Link
                    href={`/admin/jobs/${job._id}/edit`}
                    className="text-sm font-bold text-brand-navy hover:text-brand-primary truncate block"
                  >
                    {job.title}
                  </Link>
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
                      {job.country?.name} • {job.category?.name} • {formatDate(job.createdAt)}
                    </span>
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                    job.status === 'published'
                      ? 'bg-emerald-50 text-brand-success'
                      : job.status === 'draft'
                      ? 'bg-amber-50 text-amber-700'
                      : 'bg-red-50 text-red-600'
                  }`}
                >
                  {job.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

