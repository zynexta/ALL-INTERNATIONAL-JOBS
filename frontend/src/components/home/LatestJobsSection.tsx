import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Job } from '@/types';
import { JobCard } from '@/components/jobs/JobCard';

interface LatestJobsSectionProps {
  jobs: Job[];
  whatsappNumber?: string;
}

export const LatestJobsSection: React.FC<LatestJobsSectionProps> = ({
  jobs,
  whatsappNumber,
}) => {
  return (
    <section className="py-16 bg-brand-bg">
      <div className="container-page">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block rounded-full bg-brand-light px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-brand-primary">
              FRESH OPENINGS
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-brand-navy">
              Latest <span className="text-brand-primary">Job Opportunities</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-brand-muted">
              Explore the latest overseas job vacancies from trusted international employers.
            </p>
          </div>

          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl border border-brand-primary/30 bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-brand-navy shadow-sm hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all shrink-0"
          >
            View All Jobs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Compact 4-Column Desktop / 2-Column Mobile Grid */}
        {jobs.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <p className="text-base font-semibold text-brand-muted">
              No active job vacancies are published right now. Check back soon!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {jobs.slice(0, 8).map((job) => (
              <JobCard key={job._id} job={job} whatsappNumber={whatsappNumber} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
