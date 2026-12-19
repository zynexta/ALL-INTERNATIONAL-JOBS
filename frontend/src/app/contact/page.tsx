import React from 'react';
import type { Metadata } from 'next';
import { Phone, Mail, MapPin } from 'lucide-react';
import { PublicShell } from '@/components/layout/PublicShell';
import { ContactForm } from '@/components/contact/ContactForm';
import { SocialLinksBar } from '@/components/ui/SocialLinksBar';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { RecruitmentSafetyNotice } from '@/components/seo/RecruitmentSafetyNotice';
import { getPublicShellData } from '@/lib/publicData';
import { buildGeneralWhatsAppUrl } from '@/lib/whatsapp';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with ALL INTERNATIONAL JOBS via phone, WhatsApp, email, or our online contact form.',
  alternates: {
    canonical: '/contact',
  },
};

export default async function ContactPage() {
  const { settings } = await getPublicShellData();
  const whatsappUrl = buildGeneralWhatsAppUrl(settings.whatsappNumber);

  return (
    <PublicShell>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ]}
      />
      <section className="bg-gradient-to-r from-brand-navy to-brand-primary py-12 text-white">
        <div className="container-page">
          <h1 className="text-3xl sm:text-4xl font-extrabold">Contact Us</h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-blue-100">
            Have questions about a vacancy or want to partner with us? Reach out to our recruitment team.
          </p>
        </div>
      </section>

      <div className="container-page py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card space-y-5">
              <h2 className="text-xl font-extrabold text-brand-navy">
                Direct Contact Information
              </h2>

              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-primary">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-brand-muted">Phone Number</p>
                  <a
                    href={`tel:${(settings.contactPhone || '+91 8301067734').replace(/\s+/g, '')}`}
                    className="text-base font-bold text-brand-navy hover:text-brand-primary"
                  >
                    {settings.contactPhone || '+91 8301067734'}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-brand-success">
                  <WhatsAppIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-brand-muted">WhatsApp Support</p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-bold text-brand-success hover:underline"
                  >
                    Chat on WhatsApp ({settings.whatsappNumber || '8301067734'})
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-primary">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-brand-muted">Email Address</p>
                  <a
                    href={`mailto:${settings.email}`}
                    className="text-base font-bold text-brand-navy hover:text-brand-primary"
                  >
                    {settings.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-primary">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-brand-muted">Office Address</p>
                  <p className="text-sm font-semibold text-brand-text">{settings.address}</p>
                </div>
              </div>

              {(settings.socialLinks?.facebook ||
                settings.socialLinks?.instagram ||
                settings.socialLinks?.linkedin ||
                settings.socialLinks?.youtube) && (
                <div className="pt-3 border-t border-slate-100">
                  <p className="text-xs font-bold uppercase tracking-wide text-brand-muted mb-2.5">
                    Follow Us
                  </p>
                  <SocialLinksBar socialLinks={settings.socialLinks} variant="light" />
                </div>
              )}
            </div>

            {settings.googleMapsEmbedUrl && (
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
                <iframe
                  src={settings.googleMapsEmbedUrl}
                  title="Office Location Map"
                  className="h-64 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}

            <RecruitmentSafetyNotice compact />
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-card">
              <h2 className="text-xl font-extrabold text-brand-navy mb-2">
                Send Us a Message
              </h2>
              <p className="text-sm text-brand-muted mb-6">
                Fill out the form below and our team will respond as soon as possible.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}

