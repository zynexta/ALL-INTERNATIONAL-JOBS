'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { Plus, Edit3, Trash2, Loader2, X, Save } from 'lucide-react';
import { apiClient } from '@/lib/api';
import { Category } from '@/types';
import { useToast } from '@/components/ui/ToastProvider';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';
import { ImageUploader } from '@/components/admin/ImageUploader';
import { AVAILABLE_CATEGORY_ICONS, DynamicIcon } from '@/components/ui/DynamicIcon';
import { resolveImageUrl } from '@/lib/utils';

export default function AdminCategoriesPage() {
  const { showToast } = useToast();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);
  const [deleting, setDeleting] = useState(false);

  const [form, setForm] = useState({
    name: '',
    slug: '',
    icon: 'Briefcase',
    image: '',
    description: '',
    isActive: true,
    displayOrder: 0,
  });

  const loadCategories = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiClient.get('/admin/categories');
      setCategories(res.data.data || []);
    } catch {
      showToast('Failed to load categories', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const openCreate = () => {
    setEditing(null);
    setForm({
      name: '',
      slug: '',
      icon: 'Briefcase',
      image: '',
      description: '',
      isActive: true,
      displayOrder: categories.length + 1,
    });
    setModalOpen(true);
  };

  const openEdit = (cat: Category) => {
    setEditing(cat);
    setForm({
      name: cat.name,
      slug: cat.slug,
      icon: cat.icon || 'Briefcase',
      image: cat.image || '',
      description: cat.description || '',
      isActive: cat.isActive,
      displayOrder: cat.displayOrder,
    });
    setModalOpen(true);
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
        await apiClient.put(`/admin/categories/${editing._id}`, payload);
        showToast('Category updated');
      } else {
        await apiClient.post('/admin/categories', payload);
        showToast('Category added');
      }
      setModalOpen(false);
      loadCategories();
    } catch (err: any) {
      showToast(err?.response?.data?.message || 'Failed to save category', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await apiClient.delete(`/admin/categories/${deleteTarget._id}`);
      showToast('Category deleted');
      setDeleteTarget(null);
      loadCategories();
    } catch (err: any) {
      showToast(err?.response?.data?.message || 'Cannot delete category', 'error');
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-navy">Category Management</h1>
          <p className="text-sm text-brand-muted">
            Manage job categories, icons, and display order.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-brand-navy"
        >
          <Plus className="h-4 w-4" /> Add Category
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-7 w-7 animate-spin text-brand-primary" />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => {
            const imgUrl = resolveImageUrl(cat.image);
            return (
              <div
                key={cat._id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card"
              >
                <div>
                  <div className="relative h-32 bg-brand-navy">
                    {imgUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={imgUrl}
                        alt={cat.name}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-navy to-brand-primary text-white/40">
                        <DynamicIcon name={cat.icon} className="h-10 w-10" />
                      </div>
                    )}
                    <div className="absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 text-brand-primary shadow-sm">
                      <DynamicIcon name={cat.icon} className="h-4 w-4" />
                    </div>
                    <span
                      className={`absolute top-3 right-3 rounded-full px-2.5 py-0.5 text-[11px] font-bold shadow-sm ${
                        cat.isActive
                          ? 'bg-emerald-500 text-white'
                          : 'bg-slate-600 text-white'
                      }`}
                    >
                      {cat.isActive ? 'Active' : 'Disabled'}
                    </span>
                  </div>

                  <div className="p-4">
                    <h2 className="text-base font-extrabold text-brand-navy">{cat.name}</h2>
                    <p className="mt-0.5 text-xs font-semibold text-brand-primary">
                      {cat.totalJobs ?? 0} linked job(s) • Order {cat.displayOrder}
                    </p>
                    <p className="mt-2 text-xs text-brand-muted line-clamp-2">
                      {cat.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 border-t border-slate-100 px-4 py-3">
                  <button
                    type="button"
                    onClick={() => openEdit(cat)}
                    className="inline-flex items-center gap-1 rounded-lg bg-brand-light px-2.5 py-1.5 text-xs font-bold text-brand-primary hover:bg-brand-primary hover:text-white transition-colors"
                  >
                    <Edit3 className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(cat)}
                    className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-2.5 py-1.5 text-xs font-bold text-red-600 hover:bg-red-100 transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 overflow-y-auto">
          <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h2 className="text-lg font-extrabold text-brand-navy">
                {editing ? 'Edit Category' : 'Add Category'}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)}>
                <X className="h-5 w-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-brand-navy mb-1">
                    Category Name *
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

              <div>
                <label className="block text-xs font-bold uppercase text-brand-navy mb-2">
                  Select Icon
                </label>
                <div className="grid grid-cols-6 gap-2">
                  {AVAILABLE_CATEGORY_ICONS.map((iconName) => (
                    <button
                      key={iconName}
                      type="button"
                      onClick={() => setForm({ ...form, icon: iconName })}
                      className={`flex flex-col items-center justify-center rounded-xl border p-2.5 transition-colors ${
                        form.icon === iconName
                          ? 'border-brand-primary bg-brand-light text-brand-primary'
                          : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                      }`}
                      title={iconName}
                    >
                      <DynamicIcon name={iconName} className="h-5 w-5" />
                    </button>
                  ))}
                </div>
              </div>

              <ImageUploader
                label="Trade / Category Image"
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
                Category is Active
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
                  {saving ? 'Saving...' : 'Save Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Category"
        description={`Are you sure you want to delete "${deleteTarget?.name}"? Categories linked to existing jobs cannot be deleted.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

