import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';
import { Category, Country, WebsiteSettings } from '@/types';
import { Logo } from '@/components/ui/Logo';
import { CountryFlag } from '@/components/ui/CountryFlag';
import { SocialLinksBar } from '@/components/ui/SocialLinksBar';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { buildGeneralWhatsAppUrl } from '@/lib/whatsapp';

interface FooterProps {
  settings: WebsiteSettings;
  countries: Country[];
  categories: Category[];
}

export const Footer: React.FC<FooterProps> = ({ settings, countries, categories }) => {
  const whatsappUrl = buildGeneralWhatsAppUrl(settings.whatsappNumber);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-white pt-10 md:pt-16 pb-8">
      <div className="container-page">
        <div className="grid grid-cols-1 gap-4 md:gap-10 md:grid-cols-2 lg:grid-cols-4 pb-8 md:pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="space-y-4 rounded-2xl border border-white/15 bg-white/[0.06] p-5 shadow-[0_8px_24px_rgba(3,20,52,0.22)] md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none">
            <Logo logoUrl={settings.logoUrl} siteName={settings.siteName} inverted />
            {settings.siteTagline && (
              <p className="text-xs font-bold uppercase tracking-wider text-[#7CC4FF]">
                {settings.siteTagline}
              </p>
            )}
            <p className="text-sm leading-relaxed text-slate-300">
              {settings.footerDescription}
            </p>
            <div className="pt-1">
              <SocialLinksBar socialLinks={settings.socialLinks} variant="dark" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 shadow-[0_8px_24px_rgba(3,20,52,0.22)] md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none">
            <h3 className="text-base font-bold text-white mb-3.5 md:mb-4">Quick Links</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 md:block md:space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/jobs" className="hover:text-white transition-colors">
                  Browse All Jobs
                </Link>
              </li>
              <li>
                <Link href="/gulf-jobs" className="hover:text-white transition-colors">
                  Gulf Jobs
                </Link>
              </li>
              <li>
                <Link href="/countries" className="hover:text-white transition-colors">
                  Explore Countries
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-white transition-colors">
                  Job Categories
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-white transition-colors">
                  Career Guides
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Countries & Categories */}
          <div className="grid grid-cols-2 gap-3.5 md:gap-6">
            <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-4 shadow-[0_8px_24px_rgba(3,20,52,0.22)] md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none">
              <h3 className="text-base font-bold text-white mb-3.5 md:mb-4">Countries</h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                {countries.slice(0, 6).map((c) => (
                  <li key={c._id}>
                    <Link
                      href={`/countries/${c.slug}`}
                      className="hover:text-white transition-colors inline-flex items-center gap-2"
                    >
                      <CountryFlag
                        slug={c.slug}
                        name={c.name}
                        emoji={c.flag}
                        isoCode={c.isoCode}
                        flagImage={c.flagImage}
                        size="xs"
                      />
                      <span>{c.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-4 shadow-[0_8px_24px_rgba(3,20,52,0.22)] md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none">
              <h3 className="text-base font-bold text-white mb-3.5 md:mb-4">Categories</h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                {categories.slice(0, 6).map((cat) => (
                  <li key={cat._id}>
                    <Link
                      href={`/categories/${cat.slug}`}
                      className="hover:text-white transition-colors"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 shadow-[0_8px_24px_rgba(3,20,52,0.22)] md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none">
            <h3 className="text-base font-bold text-white mb-3.5 md:mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-brand-secondary shrink-0 mt-0.5" />
                <a
                  href={`tel:${(settings.contactPhone || '+91 8301067734').replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors"
                >
                  {settings.contactPhone || '+91 8301067734'}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <WhatsAppIcon className="h-4 w-4 text-brand-success shrink-0 mt-0.5" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: {settings.whatsappNumber || '8301067734'}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-brand-secondary shrink-0 mt-0.5" />
                <a href={`mailto:${settings.email}`} className="hover:text-white transition-colors">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-brand-secondary shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {year} {settings.siteName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

