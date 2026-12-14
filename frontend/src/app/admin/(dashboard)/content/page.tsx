'use client';

import React, { useEffect, useState } from 'react';
import { Save, Loader2 } from 'lucide-react';
import { apiClient } from '@/lib/api';
import { WebsiteSettings } from '@/types';
import { ImageUploader } from '@/components/admin/ImageUploader';
import { useToast } from '@/components/ui/ToastProvider';

export default function AdminWebsiteContentPage() {
  const { showToast } = useToast();
  const [settings, setSettings] = useState<WebsiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    apiClient
      .get('/admin/settings')
      .then((res) => {
        setSettings(res.data.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    try {
      const res = await apiClient.put('/admin/settings', settings);
      setSettings(res.data.data);
      showToast('Website content updated successfully');
    } catch (err: any) {
      showToast(err?.response?.data?.message || 'Failed to update content', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading || !settings) {
    return (
      <div className="flex justify-center py-16">
        <Loader2 className="h-7 w-7 animate-spin text-brand-primary" />
      </div>
    );
  }

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-brand-text focus:border-brand-primary focus:bg-white focus:outline-none';
  const labelClass = 'block text-xs font-bold uppercase tracking-wide text-brand-navy mb-1.5';

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-navy">Website Content Management</h1>
          <p className="text-sm text-brand-muted">
            Manage your official website logo, statistics display, and WhatsApp CTA content.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-brand-navy"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Content
        </button>
      </div>

      {/* Official Website Logo */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
        <h2 className="text-base font-extrabold text-brand-navy border-b border-slate-100 pb-3">
          Official Website Logo
        </h2>
        <div className="max-w-md">
          <ImageUploader
            label="Official Website Logo"
            value={settings.logoUrl}
            onChange={(url) => setSettings({ ...settings, logoUrl: url })}
            helperText="Upload the exact official logo without altering it."
          />
        </div>
      </div>

      {/* Statistics & WhatsApp CTA */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
        <h2 className="text-base font-extrabold text-brand-navy border-b border-slate-100 pb-3">
          Statistics &amp; WhatsApp CTA
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className={labelClass}>Job Seekers Display Value</label>
            <input
              type="text"
              value={settings.stats?.jobSeekersCount || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  stats: { ...settings.stats, jobSeekersCount: e.target.value },
                })
              }
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Platform Trust Label</label>
            <input
              type="text"
              value={settings.stats?.platformLabel || ''}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  stats: { ...settings.stats, platformLabel: e.target.value },
                })
              }
              className={inputClass}
            />
          </div>
          <div className="flex items-end pb-2">
            <label className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy cursor-pointer">
              <input
                type="checkbox"
                checked={settings.stats?.showJobSeekers ?? true}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    stats: { ...settings.stats, showJobSeekers: e.target.checked },
                  })
                }
              />
              Show Job Seekers Stat
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
          <div>
            <label className={labelClass}>WhatsApp CTA Heading</label>
            <input
              type="text"
              value={settings.whatsappCtaHeading}
              onChange={(e) =>
                setSettings({ ...settings, whatsappCtaHeading: e.target.value })
              }
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>WhatsApp Document Instruction Note</label>
            <input
              type="text"
              value={settings.whatsappApplicationNote}
              onChange={(e) =>
                setSettings({ ...settings, whatsappApplicationNote: e.target.value })
              }
              className={inputClass}
            />
          </div>
        </div>
        <div>
          <label className={labelClass}>WhatsApp CTA Description</label>
          <textarea
            rows={2}
            value={settings.whatsappCtaDescription}
            onChange={(e) =>
              setSettings({ ...settings, whatsappCtaDescription: e.target.value })
            }
            className={inputClass}
          />
        </div>
      </div>
    </form>
  );
}
