'use client';

import React, { useEffect, useState } from 'react';
import { ZoomIn, X } from 'lucide-react';

interface PosterLightboxProps {
  src: string;
  alt: string;
}

export const PosterLightbox: React.FC<PosterLightboxProps> = ({ src, alt }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen(true);
          }
        }}
        aria-label="Click to zoom poster"
        className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3 shadow-card flex justify-center cursor-zoom-in"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className="max-h-[640px] w-auto max-w-full rounded-xl object-contain transition-transform duration-200 group-hover:scale-[1.01]"
        />
        <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-xl bg-brand-navy/85 px-3 py-1.5 text-xs font-bold text-white shadow-md backdrop-blur-sm opacity-90 group-hover:opacity-100 transition-opacity">
          <ZoomIn className="h-3.5 w-3.5" />
          Tap to Zoom
        </span>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Full Poster View"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close Poster View"
            className="fixed top-4 right-4 z-50 flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white hover:bg-white/25 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            className="max-h-[92vh] max-w-[95vw] overflow-auto rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={alt}
              className="max-h-[90vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </>
  );
};

