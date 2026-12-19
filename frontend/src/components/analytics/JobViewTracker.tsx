'use client';

import { useEffect, useRef } from 'react';
import { trackEvent } from '@/lib/analytics';

interface JobViewTrackerProps {
  slug: string;
  country?: string;
  category?: string;
}

export const JobViewTracker: React.FC<JobViewTrackerProps> = ({
  slug,
  country,
  category,
}) => {
  const trackedRef = useRef(false);

  useEffect(() => {
    if (trackedRef.current) return;
    trackedRef.current = true;
    trackEvent('job_detail_view', {
      job_slug: slug,
      country,
      category,
    });
  }, [slug, country, category]);

  return null;
};

