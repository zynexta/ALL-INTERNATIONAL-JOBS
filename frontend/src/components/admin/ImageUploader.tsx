'use client';

import React, { useRef, useState } from 'react';
import { Upload, Trash2, Loader2, Image as ImageIcon } from 'lucide-react';
import { apiClient } from '@/lib/api';
import { resolveImageUrl } from '@/lib/utils';
import { useToast } from '@/components/ui/ToastProvider';

interface ImageUploaderProps {
  label: string;
  value?: string;
  onChange: (url: string) => void;
  helperText?: string;
  posterMode?: boolean;
}

const ALLOWED_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/svg+xml',
];
const MAX_SIZE_BYTES = 4 * 1024 * 1024; // 4MB (Vercel Serverless safe)

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  label,
  value = '',
  onChange,
  helperText,
  posterMode = false,
}) => {
  const { showToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const sessionUploadsRef = useRef<Set<string>>(new Set());
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);

  const cleanupSessionUpload = async (urlToRemove?: string) => {
    if (!urlToRemove || !sessionUploadsRef.current.has(urlToRemove)) return;
    sessionUploadsRef.current.delete(urlToRemove);
    try {
      await apiClient.post('/admin/upload/delete-by-url', { url: urlToRemove });
    } catch {
      // non-blocking cleanup
    }
  };

  const uploadFile = async (file: File) => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      showToast(
        'Unsupported file type. Please upload JPG, PNG, WEBP, or SVG.',
        'error'
      );
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      showToast('File size exceeds 4 MB limit.', 'error');
      return;
    }

    const formData = new FormData();
    formData.append('image', file);

    setUploading(true);
    try {
      const previousUrl = value;
      const res = await apiClient.post('/admin/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const newUrl: string = res.data.data.url;
      sessionUploadsRef.current.add(newUrl);
      onChange(newUrl);
      if (previousUrl && previousUrl !== newUrl) {
        void cleanupSessionUpload(previousUrl);
      }
      showToast('Image uploaded successfully');
    } catch (err: any) {
      showToast(err?.response?.data?.message || 'Image upload failed', 'error');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) uploadFile(file);
  };

  const previewUrl = resolveImageUrl(value);

  return (
    <div className="space-y-2">
      <label className="block text-xs font-bold uppercase tracking-wide text-brand-navy">
        {label}
      </label>

      {previewUrl ? (
        <div className="relative rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3">
          <div
            className={
              posterMode
                ? 'mx-auto aspect-[3/4] max-h-80 overflow-hidden rounded-xl bg-white border border-slate-100 flex items-center justify-center p-1.5'
                : 'overflow-hidden rounded-xl'
            }
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewUrl}
              alt={label}
              className={
                posterMode
                  ? 'h-full w-full object-contain rounded-lg'
                  : 'h-40 w-full rounded-lg object-cover'
              }
            />
          </div>
          <div className="mt-3 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-light px-3.5 py-2 text-xs font-bold text-brand-primary hover:bg-brand-primary hover:text-white transition-colors"
            >
              <Upload className="h-3.5 w-3.5" />
              Replace Image
            </button>
            <button
              type="button"
              onClick={() => {
                void cleanupSessionUpload(value);
                onChange('');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-red-50 px-3.5 py-2 text-xs font-bold text-red-600 hover:bg-red-100 transition-colors"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Remove
            </button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click();
          }}
          className={`flex w-full cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-8 text-center transition-colors ${
            dragging
              ? 'border-brand-primary bg-brand-light/70'
              : 'border-slate-300 bg-slate-50 hover:border-brand-primary hover:bg-brand-light/40'
          }`}
        >
          {uploading ? (
            <Loader2 className="h-8 w-8 animate-spin text-brand-primary" />
          ) : (
            <ImageIcon className="h-8 w-8 text-brand-primary/60" />
          )}
          <span className="mt-2.5 text-xs sm:text-sm font-bold text-brand-navy">
            {uploading
              ? 'Uploading image...'
              : 'Drag & drop image here, or click to browse'}
          </span>
          <span className="mt-1 text-[11px] text-brand-muted">
            Supported: JPG, PNG, WEBP, SVG • Max size: 5 MB
          </span>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/svg+xml"
        onChange={handleFileChange}
        className="hidden"
      />

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Or paste image URL..."
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-brand-text focus:border-brand-primary focus:outline-none"
      />
      {helperText && <p className="text-[11px] text-brand-muted">{helperText}</p>}
    </div>
  );
};
