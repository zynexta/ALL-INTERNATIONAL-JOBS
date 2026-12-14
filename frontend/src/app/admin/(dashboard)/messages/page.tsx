'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { Mail, Trash2, Loader2, X, CheckCircle2 } from 'lucide-react';
import { apiClient } from '@/lib/api';
import { ContactMessage } from '@/types';
import { useToast } from '@/components/ui/ToastProvider';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';
import { CustomDropdown } from '@/components/ui/CustomDropdown';
import { formatDate } from '@/lib/utils';

export default function AdminMessagesPage() {
  const { showToast } = useToast();
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [selected, setSelected] = useState<ContactMessage | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ContactMessage | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadMessages = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiClient.get('/admin/contact', {
        params: statusFilter ? { status: statusFilter } : {},
      });
      setMessages(res.data.data || []);
    } catch {
      showToast('Failed to load contact messages', 'error');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, showToast]);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  const updateStatus = async (id: string, status: 'unread' | 'read' | 'resolved') => {
    try {
      const res = await apiClient.patch(`/admin/contact/${id}/status`, { status });
      showToast(`Marked as ${status}`);
      if (selected && selected._id === id) {
        setSelected(res.data.data);
      }
      loadMessages();
    } catch {
      showToast('Failed to update status', 'error');
    }
  };

  const openMessage = (msg: ContactMessage) => {
    setSelected(msg);
    if (msg.status === 'unread') {
      updateStatus(msg._id, 'read');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await apiClient.delete(`/admin/contact/${deleteTarget._id}`);
      showToast('Message deleted');
      if (selected?._id === deleteTarget._id) setSelected(null);
      setDeleteTarget(null);
      loadMessages();
    } catch {
      showToast('Failed to delete message', 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-navy">Contact Messages</h1>
          <p className="text-sm text-brand-muted">
            Review inquiries submitted through the public Contact Us form.
          </p>
        </div>
        <CustomDropdown
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            { value: '', label: 'All Messages' },
            { value: 'unread', label: 'Unread' },
            { value: 'read', label: 'Read' },
            { value: 'resolved', label: 'Resolved' },
          ]}
          ariaLabel="Filter Messages by Status"
          buttonClassName="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-brand-navy hover:bg-brand-light/40 min-w-[160px]"
          menuWidthClass="right-0 w-44"
        />
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-7 w-7 animate-spin text-brand-primary" />
        </div>
      ) : messages.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-brand-muted shadow-card">
          No contact messages found.
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
          <table className="w-full text-left text-sm">
            <thead className="bg-brand-bg text-xs font-bold uppercase text-brand-navy border-b border-slate-200">
              <tr>
                <th className="px-5 py-3.5">Sender</th>
                <th className="px-5 py-3.5">Subject</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Date</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {messages.map((msg) => (
                <tr
                  key={msg._id}
                  onClick={() => openMessage(msg)}
                  className={`cursor-pointer hover:bg-slate-50 ${
                    msg.status === 'unread' ? 'bg-blue-50/40 font-semibold' : ''
                  }`}
                >
                  <td className="px-5 py-4">
                    <p className="font-bold text-brand-navy">{msg.name}</p>
                    <p className="text-xs text-brand-muted">{msg.email} • {msg.phone}</p>
                  </td>
                  <td className="px-5 py-4 text-brand-text">{msg.subject}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                        msg.status === 'unread'
                          ? 'bg-brand-primary text-white'
                          : msg.status === 'resolved'
                          ? 'bg-emerald-50 text-brand-success'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {msg.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-xs text-brand-muted">
                    {formatDate(msg.createdAt)}
                  </td>
                  <td className="px-5 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(msg)}
                      className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-lg font-extrabold text-brand-navy">{selected.subject}</h2>
                <p className="text-xs text-brand-muted">
                  From {selected.name} ({selected.email} • {selected.phone})
                </p>
              </div>
              <button type="button" onClick={() => setSelected(null)}>
                <X className="h-5 w-5 text-slate-400" />
              </button>
            </div>

            <div className="rounded-xl bg-brand-bg p-4 text-sm leading-relaxed text-brand-text whitespace-pre-line">
              {selected.message}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => updateStatus(selected._id, 'unread')}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-brand-navy"
                >
                  <Mail className="h-3.5 w-3.5" /> Mark Unread
                </button>
                <button
                  type="button"
                  onClick={() => updateStatus(selected._id, 'resolved')}
                  className="inline-flex items-center gap-1 rounded-xl bg-brand-success px-3 py-2 text-xs font-bold text-white"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Mark Resolved
                </button>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-xl bg-brand-primary px-4 py-2 text-xs font-bold text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Message"
        description={`Delete message from "${deleteTarget?.name}"?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

