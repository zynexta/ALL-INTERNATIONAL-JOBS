'use client';

import React, { useState } from 'react';
import { Share2, Copy, Check } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { buildJobWhatsAppShareUrl } from '@/lib/whatsapp';

interface JobShareButtonsProps {
  jobTitle: string;
  countryName: string;
  jobUrl: string;
}

export const JobShareButtons: React.FC<JobShareButtonsProps> = ({
  jobTitle,
  countryName,
  jobUrl,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jobUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${jobTitle} in ${countryName}`,
          text: `Check out this international job vacancy: ${jobTitle} in ${countryName}`,
          url: jobUrl,
        });
      } catch {
        // user cancelled share
      }
    } else {
      handleCopy();
    }
  };

  const whatsappShareUrl = buildJobWhatsAppShareUrl({
    jobTitle,
    countryName,
    jobUrl,
  });

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <a
        href={whatsappShareUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-brand-success hover:bg-emerald-100 transition-colors"
      >
        <WhatsAppIcon className="h-3.5 w-3.5" />
        Share on WhatsApp
      </a>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-brand-navy hover:bg-brand-light transition-colors"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-brand-success" />
            Copied!
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            Copy Link
          </>
        )}
      </button>

      <button
        type="button"
        onClick={handleNativeShare}
        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-brand-navy hover:bg-brand-light transition-colors"
      >
        <Share2 className="h-3.5 w-3.5" />
        Share
      </button>
    </div>
  );
};

