import React from 'react';
import { Briefcase, Globe2, Users, ShieldCheck } from 'lucide-react';
import { WebsiteSettings } from '@/types';

interface StatsBarProps {
  settings: WebsiteSettings;
}

export const StatsBar: React.FC<StatsBarProps> = ({ settings }) => {
  const publishedJobs = settings.liveStats?.publishedJobsCount ?? 0;
  const activeCountries = settings.liveStats?.activeCountriesCount ?? 0;

  const items = [
    {
      label: 'Job Vacancies',
      value: `${publishedJobs}+`,
      icon: Briefcase,
    },
    {
      label: 'Countries',
      value: `${activeCountries}+`,
      icon: Globe2,
    },
    ...(settings.stats?.showJobSeekers && settings.stats?.jobSeekersCount
      ? [
          {
            label: 'Job Seekers',
            value: settings.stats.jobSeekersCount,
            icon: Users,
          },
        ]
      : []),
    {
      label: 'Recruitment Platform',
      value: settings.stats?.platformLabel || 'Trusted',
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="container-page relative z-20">
      <div
        className={`grid grid-cols-2 ${
          items.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
        } divide-y sm:divide-y-0 lg:divide-x divide-blue-200/50 rounded-3xl lg:rounded-full border border-white/80 bg-white/80 backdrop-blur-xl px-4 py-3.5 shadow-[0_20px_50px_rgba(4,24,58,0.22)]`}
      >
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="flex items-center justify-start sm:justify-center gap-3.5 px-3 sm:px-4 py-2"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#DCEBFF] text-[#0878E8] shadow-sm border border-white">
                <Icon className="h-5 w-5 stroke-[2]" />
              </div>
              <div className="min-w-0">
                <p className="text-lg sm:text-xl font-extrabold text-[#073B78] leading-tight truncate">
                  {item.value}
                </p>
                <p className="text-xs font-semibold text-[#475569] truncate">
                  {item.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
