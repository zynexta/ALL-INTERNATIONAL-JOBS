'use client';

import React, { useState } from 'react';
import { FileText } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { buildJobWhatsAppApplyUrl } from '@/lib/whatsapp';
import { trackEvent } from '@/lib/analytics';

interface JobApplyBoxProps {
  whatsappNumber: string;
  jobTitle: string;
  countryName: string;
  jobUrl: string;
  jobRoles?: string[];
  applicationNote: string;
  contactPhone: string;
}

export const JobApplyBox: React.FC<JobApplyBoxProps> = ({
  whatsappNumber,
  jobTitle,
  countryName,
  jobUrl,
  jobRoles = [],
  applicationNote,
  contactPhone,
}) => {
  const [selectedRole, setSelectedRole] = useState<string>('');

  const effectiveTitle = selectedRole
    ? `${selectedRole} (${jobTitle})`
    : jobTitle;

  const whatsappApplyUrl = buildJobWhatsAppApplyUrl({
    whatsappNumber,
    jobTitle: effectiveTitle,
    countryName,
    jobUrl,
  });

  return (
    <div className="sticky top-24 rounded-2xl border border-blue-200 bg-white p-6 shadow-card">
      <div className="rounded-xl bg-brand-light p-4 border border-blue-100">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-primary">
          Easy WhatsApp Application
        </p>
        <h3 className="mt-1 text-lg font-extrabold text-brand-navy">
          Apply for this Vacancy
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-brand-muted">
          {applicationNote}
        </p>
      </div>

      {jobRoles.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-bold text-brand-navy mb-2">
            Select Role (Optional):
          </p>
          <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
            {jobRoles.map((role) => {
              const active = selectedRole === role;
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => setSelectedRole(active ? '' : role)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-brand-primary bg-brand-primary text-white'
                      : 'border-slate-200 bg-slate-50 text-brand-navy hover:border-brand-primary/50 hover:bg-brand-light'
                  }`}
                >
                  {role}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="mt-4 space-y-2 text-xs text-brand-text">
        <div className="flex items-start gap-2">
          <FileText className="h-4 w-4 text-brand-primary shrink-0 mt-0.5" />
          <span>
            Required in <strong>one single PDF</strong>: CV, Licence Copy, Full-size Photo, and Passport Copy.
          </span>
        </div>
      </div>

      <a
        href={whatsappApplyUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-ga-handled="true"
        onClick={() =>
          trackEvent('apply_button_click', {
            job_title: effectiveTitle,
            country: countryName,
          })
        }
        className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-xl bg-brand-success px-6 py-4 text-base font-extrabold text-white shadow-lg hover:bg-emerald-600 transition-all"
      >
        <WhatsAppIcon className="h-5 w-5" />
        Apply on WhatsApp
      </a>

      <p className="mt-3 text-center text-xs font-medium text-brand-muted">
        Official Number: {contactPhone}
      </p>
    </div>
  );
};

