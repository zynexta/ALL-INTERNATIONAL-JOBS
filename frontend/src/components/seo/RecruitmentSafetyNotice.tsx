import React from 'react';
import { ShieldAlert } from 'lucide-react';

interface RecruitmentSafetyNoticeProps {
  compact?: boolean;
}

export const RecruitmentSafetyNotice: React.FC<RecruitmentSafetyNoticeProps> = ({
  compact = false,
}) => {
  return (
    <aside
      aria-label="Recruitment Safety Notice"
      className={`rounded-2xl border border-amber-200/80 bg-amber-50/70 ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
          <ShieldAlert className="h-5 w-5" />
        </div>
        <div className="space-y-1 text-xs sm:text-sm leading-relaxed text-slate-700">
          <p className="font-extrabold text-brand-navy">
            Recruitment Safety &amp; Verification Notice
          </p>
          <p>
            Applicants should independently verify employers, job offers, and recruitment
            agencies through official government portals (such as{' '}
            <a
              href="https://emigrate.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand-primary underline hover:text-brand-navy"
            >
              eMigrate (MEA India)
            </a>
            ) before paying any fees or sharing sensitive personal documents. All International
            Jobs operates as an international job discovery portal and cannot independently
            guarantee every third-party listing.
          </p>
        </div>
      </div>
    </aside>
  );
};

