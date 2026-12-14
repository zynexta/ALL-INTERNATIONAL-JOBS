'use client';

import React, { useEffect, useState } from 'react';
import { Save, Loader2 } from 'lucide-react';
import { apiClient } from '@/lib/api';
import { WebsiteSettings } from '@/types';
import { useToast } from '@/components/ui/ToastProvider';

export default function AdminGeneralSettingsPage() {
  const { showToast } = useToast();
  const [settings, setSettings] = useState<WebsiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    apiClient
      .get('/admin/settings')
      .then((res) => setSettings(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    try {
      const res = await apiClient.put('/admin/settings', settings);
      setSettings(res.data.data);
      showToast('General settings saved');
    } catch (err: any) {
      showToast(err?.response?.data?.message || 'Failed to save settings', 'error');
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
          <h1 className="text-2xl font-extrabold text-brand-navy">General Settings</h1>
          <p className="text-sm text-brand-muted">
            Configure contact numbers, WhatsApp, social links, currency, and SEO defaults.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-brand-navy"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Settings
        </button>
      </div>

      {/* Contact & WhatsApp */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
        <h2 className="text-base font-extrabold text-brand-navy border-b border-slate-100 pb-3">
          Contact & WhatsApp Configuration
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Contact Phone</label>
            <input
              type="text"
              value={settings.contactPhone}
              onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>WhatsApp Number</label>
            <input
              type="text"
              value={settings.whatsappNumber}
              onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Contact Email</label>
            <input
              type="email"
              value={settings.email}
              onChange={(e) => setSettings({ ...settings, email: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Default Currency</label>
            <input
              type="text"
              value={settings.defaultCurrency}
              onChange={(e) => setSettings({ ...settings, defaultCurrency: e.target.value })}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Office Address</label>
          <input
            type="text"
            value={settings.address}
            onChange={(e) => setSettings({ ...settings, address: e.target.value })}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Google Maps Embed URL</label>
          <input
            type="text"
            value={settings.googleMapsEmbedUrl}
            onChange={(e) => setSettings({ ...settings, googleMapsEmbedUrl: e.target.value })}
            placeholder="https://www.google.com/maps/embed?..."
            className={inputClass}
          />
        </div>
      </div>

      {/* Social Links */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
        <h2 className="text-base font-extrabold text-brand-navy border-b border-slate-100 pb-3">
          Social Media URLs
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {(['facebook', 'instagram', 'linkedin', 'youtube'] as const).map((net) => (
            <div key={net}>
              <label className={labelClass}>{net}</label>
              <input
                type="url"
                value={settings.socialLinks?.[net] || ''}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    socialLinks: { ...settings.socialLinks, [net]: e.target.value },
                  })
                }
                placeholder={`https://${net}.com/...`}
                className={inputClass}
              />
            </div>
          ))}
        </div>
      </div>

      {/* SEO & Expiry Behavior */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-4">
        <h2 className="text-base font-extrabold text-brand-navy border-b border-slate-100 pb-3">
          SEO & Vacancy Display Behavior
        </h2>
        <div>
          <label className={labelClass}>Default SEO Title</label>
          <input
            type="text"
            value={settings.defaultSeoTitle}
            onChange={(e) => setSettings({ ...settings, defaultSeoTitle: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Default SEO Description</label>
          <textarea
            rows={2}
            value={settings.defaultSeoDescription}
            onChange={(e) =>
              setSettings({ ...settings, defaultSeoDescription: e.target.value })
            }
            className={inputClass}
          />
        </div>
        <label className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy">
          <input
            type="checkbox"
            checked={settings.showExpiredJobs}
            onChange={(e) =>
              setSettings({ ...settings, showExpiredJobs: e.target.checked })
            }
          />
          Keep expired-deadline jobs visible on the public website
        </label>
      </div>
    </form>
  );
}

