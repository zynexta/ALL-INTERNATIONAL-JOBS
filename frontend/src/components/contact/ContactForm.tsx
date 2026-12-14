'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, Loader2, CheckCircle2 } from 'lucide-react';
import { apiClient } from '@/lib/api';
import { useToast } from '@/components/ui/ToastProvider';

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(6, 'Please enter a valid phone number'),
  subject: z.string().min(3, 'Please enter a subject'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  website: z.string().max(0).optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

export const ContactForm: React.FC = () => {
  const { showToast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { website: '' },
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      await apiClient.post('/contact', data);
      setSubmitted(true);
      reset();
      showToast('Message sent successfully! We will get back to you soon.');
    } catch (err: any) {
      const msg =
        err?.response?.data?.message || 'Failed to send message. Please try again.';
      showToast(msg, 'error');
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-brand-success" />
        <h3 className="mt-4 text-xl font-extrabold text-brand-navy">
          Thank You for Reaching Out!
        </h3>
        <p className="mt-2 text-sm text-brand-muted">
          Your inquiry has been received. Our recruitment team will review it and respond shortly.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-navy"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Honeypot field hidden from human users */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        {...register('website')}
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-brand-navy mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            {...register('name')}
            placeholder="Your full name"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-brand-text focus:border-brand-primary focus:bg-white focus:outline-none"
          />
          {errors.name && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-brand-navy mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            {...register('email')}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-brand-text focus:border-brand-primary focus:bg-white focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-brand-navy mb-1.5">
            Phone / WhatsApp *
          </label>
          <input
            type="tel"
            {...register('phone')}
            placeholder="+91 9876543210"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-brand-text focus:border-brand-primary focus:bg-white focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-brand-navy mb-1.5">
            Subject *
          </label>
          <input
            type="text"
            {...register('subject')}
            placeholder="Job Inquiry / Employer Partnership"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-brand-text focus:border-brand-primary focus:bg-white focus:outline-none"
          />
          {errors.subject && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.subject.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wide text-brand-navy mb-1.5">
          Message *
        </label>
        <textarea
          rows={5}
          {...register('message')}
          placeholder="Tell us how we can assist you..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-brand-text focus:border-brand-primary focus:bg-white focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1 text-xs font-medium text-red-600">{errors.message.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-brand-primary px-7 py-3.5 text-sm font-bold text-white shadow-md hover:bg-brand-navy disabled:opacity-60 transition-all"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" /> Send Message
          </>
        )}
      </button>
    </form>
  );
};

