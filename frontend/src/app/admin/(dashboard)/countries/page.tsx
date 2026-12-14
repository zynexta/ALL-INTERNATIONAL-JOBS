'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Plus, Edit3, Trash2, Loader2, X, Save, Search } from 'lucide-react';
import { apiClient } from '@/lib/api';
import { Country } from '@/types';
import { useToast } from '@/components/ui/ToastProvider';
import { ImageUploader } from '@/components/admin/ImageUploader';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';
import { CountryFlag } from '@/components/ui/CountryFlag';
import { WORLD_COUNTRIES, WorldCountryPreset } from '@/lib/worldCountries';
import { resolveImageUrl } from '@/lib/utils';

export default function AdminCountriesPage() {
  const { showToast } = useToast();
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Country | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Country | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [presetQuery, setPresetQuery] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);

  const [form, setForm] = useState({
    name: '',
    slug: '',
    flag: '🌍',
    isoCode: '',
    flagImage: '',
    image: '',
    description: '',
    isActive: true,
    displayOrder: 0,
  });

  const filteredPresets = useMemo(() => {
    const q = presetQuery.trim().toLowerCase();
    if (!q) return WORLD_COUNTRIES;
    return WORLD_COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) || c.isoCode.toLowerCase().includes(q)
    );
  }, [presetQuery]);

  const loadCountries = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiClient.get('/admin/countries');
      setCountries(res.data.data || []);
    } catch {
      showToast('Failed to load countries', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadCountries();
  }, [loadCountries]);

  const openCreate = () => {
    setEditing(null);
    setPresetQuery('');
    setPickerOpen(false);
    setForm({
      name: '',
      slug: '',
      flag: '🌍',
      isoCode: '',
      flagImage: '',
      image: '',
      description: '',
      isActive: true,
      displayOrder: countries.length + 1,
    });
    setModalOpen(true);
  };

  const openEdit = (c: Country) => {
    setEditing(c);
    setPresetQuery('');
    setPickerOpen(false);
    setForm({
      name: c.name,
      slug: c.slug,
      flag: c.flag,
      isoCode: c.isoCode || '',
      flagImage: c.flagImage || '',
      image: c.image || '',
      description: c.description || '',
      isActive: c.isActive,
      displayOrder: c.displayOrder,
    });
    setModalOpen(true);
  };

  const handleSelectPreset = (preset: WorldCountryPreset) => {
    setForm((prev) => ({
      ...prev,
      name: preset.name,
      isoCode: preset.isoCode,
      flag: preset.flag,
    }));
    setPickerOpen(false);
    setPresetQuery('');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        slug: form.slug.trim() || undefined,
        displayOrder: Number(form.displayOrder) || 0,
      };
      if (editing) {
        await apiClient.put(`/admin/countries/${editing._id}`, payload);
        showToast('Country updated');
      } else {
        await apiClient.post('/admin/countries', payload);
        showToast('Country added');
      }
      setModalOpen(false);
      loadCountries();
    } catch (err: any) {
      showToast(err?.response?.data?.message || 'Failed to save country', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await apiClient.delete(`/admin/countries/${deleteTarget._id}`);
      showToast('Country deleted');
      setDeleteTarget(null);
      loadCountries();
    } catch (err: any) {
      showToast(err?.response?.data?.message || 'Cannot delete country', 'error');
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-navy">Country Management</h1>
          <p className="text-sm text-brand-muted">
            Add, edit, reorder, or enable/disable destination countries.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-brand-navy"
        >
          <Plus className="h-4 w-4" /> Add Country
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-7 w-7 animate-spin text-brand-primary" />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map((c) => (
            <div
              key={c._id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card"
            >
              <div>
                <div className="relative h-36 bg-brand-navy">
                  {c.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={resolveImageUrl(c.image)}
                      alt={c.name}
                      className="h-full w-full object-cover object-[center_20%] opacity-85"
                    />
                  )}
                  <div className="absolute top-3 right-3 flex gap-1.5">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        c.isActive ? 'bg-emerald-500 text-white' : 'bg-slate-600 text-white'
                      }`}
                    >
                      {c.isActive ? 'Active' : 'Disabled'}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h2 className="flex items-center gap-2 text-lg font-extrabold text-brand-navy">
                      <CountryFlag
                        slug={c.slug}
                        name={c.name}
                        emoji={c.flag}
                        isoCode={c.isoCode}
                        flagImage={c.flagImage}
                        size="md"
                      />
                      <span>{c.name}</span>
                    </h2>
                    <span className="text-xs font-bold text-brand-muted">
                      Order: {c.displayOrder}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-brand-primary">
                    {c.totalJobs ?? 0} linked job(s)
                  </p>
                  <p className="mt-2 text-xs text-brand-muted line-clamp-2">
                    {c.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-slate-100 px-5 py-3">
                <button
                  type="button"
                  onClick={() => openEdit(c)}
                  className="inline-flex items-center gap-1 rounded-lg bg-brand-light px-3 py-1.5 text-xs font-bold text-brand-primary hover:bg-brand-primary hover:text-white"
                >
                  <Edit3 className="h-3.5 w-3.5" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(c)}
                  className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-100"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 overflow-y-auto">
          <div className="w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <div className="flex items-center gap-2.5">
                <CountryFlag
                  slug={form.slug}
                  name={form.name}
                  emoji={form.flag}
                  isoCode={form.isoCode}
                  flagImage={form.flagImage}
                  size="md"
                />
                <h2 className="text-lg font-extrabold text-brand-navy">
                  {editing ? 'Edit Country' : 'Add Country'}
                </h2>
              </div>
              <button type="button" onClick={() => setModalOpen(false)}>
                <X className="h-5 w-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              {/* Quick Pick World Country & Flag */}
              <div className="relative rounded-xl border border-blue-100 bg-brand-light/40 p-3">
                <label className="block text-xs font-bold uppercase text-brand-navy mb-1.5">
                  Quick Pick World Country &amp; Flag
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={presetQuery}
                    onFocus={() => setPickerOpen(true)}
                    onChange={(e) => {
                      setPresetQuery(e.target.value);
                      setPickerOpen(true);
                    }}
                    placeholder="Search any country (e.g. Australia, Portugal, Malta)..."
                    className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-sm focus:border-brand-primary focus:outline-none"
                  />
                </div>

                {pickerOpen && (
                  <div className="mt-2 max-h-44 overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg space-y-0.5">
                    {filteredPresets.length === 0 ? (
                      <p className="px-3 py-2 text-xs text-brand-muted">
                        No matching country preset. You can still type the name and upload a custom flag below.
                      </p>
                    ) : (
                      filteredPresets.slice(0, 40).map((preset) => (
                        <button
                          key={preset.isoCode}
                          type="button"
                          onClick={() => handleSelectPreset(preset)}
                          className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold text-brand-navy hover:bg-brand-light"
                        >
                          <span className="flex items-center gap-2">
                            <CountryFlag
                              name={preset.name}
                              isoCode={preset.isoCode}
                              emoji={preset.flag}
                              size="xs"
                            />
                            <span>{preset.name}</span>
                          </span>
                          <span className="text-[11px] uppercase text-brand-muted">
                            {preset.isoCode}
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block text-xs font-bold uppercase text-brand-navy mb-1">
                    Country Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-brand-navy mb-1">
                    ISO Code (2-Letter)
                  </label>
                  <input
                    type="text"
                    maxLength={5}
                    value={form.isoCode}
                    onChange={(e) =>
                      setForm({ ...form, isoCode: e.target.value.toLowerCase() })
                    }
                    placeholder="e.g. au, pt"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm uppercase"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-brand-navy mb-1">
                    Slug (Optional)
                  </label>
                  <input
                    type="text"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    placeholder="auto-generated"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-brand-navy mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.displayOrder}
                    onChange={(e) =>
                      setForm({ ...form, displayOrder: Number(e.target.value) })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <ImageUploader
                label="Custom Flag Image (Optional — overrides auto ISO flag)"
                value={form.flagImage}
                onChange={(url) => setForm({ ...form, flagImage: url })}
                helperText="Leave empty to automatically use the crisp circular flag for the ISO code above."
              />

              <ImageUploader
                label="Destination Banner Image"
                value={form.image}
                onChange={(url) => setForm({ ...form, image: url })}
              />

              <div>
                <label className="block text-xs font-bold uppercase text-brand-navy mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                />
                Country is Active (visible on public website)
              </label>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold text-brand-navy"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-2 text-sm font-bold text-white"
                >
                  <Save className="h-4 w-4" />
                  {saving ? 'Saving...' : 'Save Country'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Country"
        description={`Are you sure you want to delete "${deleteTarget?.name}"? Countries with linked jobs cannot be deleted until jobs are reassigned.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
