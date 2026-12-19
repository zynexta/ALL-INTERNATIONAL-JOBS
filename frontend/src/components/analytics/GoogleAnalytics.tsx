'use client';

import React, { useEffect, useRef } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { GA_MEASUREMENT_ID, trackEvent } from '@/lib/analytics';

export const GoogleAnalytics: React.FC = () => {
  const pathname = usePathname();
  const isFirstLoad = useRef(true);

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('config', GA_MEASUREMENT_ID, {
        page_path: pathname,
      });
    }
  }, [pathname]);

  // Privacy-safe delegated click tracking for WhatsApp, Phone, Country & Category links
  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;

    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a');
      if (!target || target.dataset.gaHandled === 'true') return;
      const href = target.getAttribute('href') || '';

      if (href.startsWith('https://wa.me/') || href.includes('whatsapp.com')) {
        trackEvent('whatsapp_click', { page_path: pathname });
      } else if (href.startsWith('tel:')) {
        trackEvent('phone_click', { page_path: pathname });
      } else if (href.startsWith('/countries/')) {
        trackEvent('country_engagement', { destination: href.replace('/countries/', '') });
      } else if (href.startsWith('/categories/')) {
        trackEvent('category_engagement', { category: href.replace('/categories/', '') });
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [pathname]);

  if (!GA_MEASUREMENT_ID) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', {
            anonymize_ip: true,
            page_path: window.location.pathname
          });
        `}
      </Script>
    </>
  );
};

