'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Home,
  Briefcase,
  Globe2,
  Layers,
  Users,
} from 'lucide-react';
import { Category, Country, WebsiteSettings } from '@/types';
import { Logo } from '@/components/ui/Logo';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { buildGeneralWhatsAppUrl } from '@/lib/whatsapp';
import { getCountryFlagUrl } from '@/lib/utils';

interface HeaderProps {
  settings: WebsiteSettings;
  countries: Country[];
  categories?: Category[];
}

export const Header: React.FC<HeaderProps> = ({
  settings,
  countries,
  categories = [],
}) => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<'countries' | 'categories' | null>(null);
  const [openDropdown, setOpenDropdown] = useState<'countries' | 'categories' | null>(null);
  const navRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openedByHoverRef = useRef<'countries' | 'categories' | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileAccordion(null);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleMouseEnter = (key: 'countries' | 'categories') => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (openDropdown !== key) {
      openedByHoverRef.current = key;
      setOpenDropdown(key);
    }
  };

  const handleMouseLeave = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
      openedByHoverRef.current = null;
    }, 160);
  };

  const handleDropdownButtonClick = (key: 'countries' | 'categories') => {
    if (openDropdown === key && openedByHoverRef.current !== key) {
      setOpenDropdown(null);
    } else {
      openedByHoverRef.current = null;
      setOpenDropdown(key);
    }
  };

  const phone = settings.contactPhone || '+91 8301067734';
  const whatsappUrl = buildGeneralWhatsAppUrl(settings.whatsappNumber);

  const navItemClass = (active: boolean) =>
    `group inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs xl:text-[13px] font-semibold transition-all duration-200 whitespace-nowrap ${
      active
        ? 'bg-gradient-to-r from-[#0878E8] to-[#2F8FF5] text-white shadow-[0_4px_14px_rgba(8,120,232,0.45)]'
        : 'text-blue-100/85 hover:bg-white/10 hover:text-white'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 border-b ${
        scrolled
          ? 'bg-[#042149]/95 bg-gradient-to-r from-[#031B3E]/95 via-[#062E63]/95 to-[#04234E]/95 backdrop-blur-xl border-white/20 shadow-[0_10px_30px_rgba(3,20,52,0.4)]'
          : 'bg-[#042149]/90 bg-gradient-to-r from-[#041F48]/90 via-[#07336E]/85 to-[#05295B]/90 backdrop-blur-xl border-white/15 shadow-sm'
      }`}
    >
      <div ref={navRef} className="container-page">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Original Company Logo */}
          <Logo logoUrl={settings.logoUrl} siteName={settings.siteName} inverted />

          {/* Desktop / Tablet Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-1 xl:gap-1.5"
            aria-label="Main Navigation"
          >
            <Link href="/" className={navItemClass(pathname === '/')}>
              <Home className="h-4 w-4 shrink-0" />
              <span>Home</span>
            </Link>

            <Link href="/jobs" className={navItemClass(pathname.startsWith('/jobs'))}>
              <Briefcase className="h-4 w-4 shrink-0" />
              <span>Jobs</span>
            </Link>

            {/* Countries Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('countries')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'countries'}
                onClick={() => handleDropdownButtonClick('countries')}
                className={navItemClass(pathname.startsWith('/countries'))}
              >
                <Globe2 className="h-4 w-4 shrink-0" />
                <span>Countries</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openDropdown === 'countries' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openDropdown === 'countries' && (
                <div className="absolute left-0 top-full pt-3 w-64 z-50">
                  <div className="rounded-2xl border border-slate-200/90 bg-white p-2 shadow-2xl">
                    <div className="max-h-72 overflow-y-auto space-y-0.5">
                      {countries.map((country) => {
                        const flagUrl = getCountryFlagUrl(
                          country.slug,
                          country.name,
                          country.isoCode,
                          country.flagImage
                        );
                        return (
                          <Link
                            key={country._id}
                            href={`/countries/${country.slug}`}
                            onClick={() => setOpenDropdown(null)}
                            className="flex items-center justify-between rounded-xl px-3 py-2 text-xs sm:text-sm text-brand-text hover:bg-brand-light hover:text-brand-primary transition-colors"
                          >
                            <span className="flex items-center gap-2.5 font-semibold min-w-0">
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200">
                                {flagUrl ? (
                                  // eslint-disable-next-line @next/next/no-img-element
                                  <img
                                    src={flagUrl}
                                    alt={country.name}
                                    className="h-full w-full object-cover"
                                  />
                                ) : (
                                  <span className="text-xs">{country.flag}</span>
                                )}
                              </span>
                              <span className="truncate">{country.name}</span>
                            </span>
                            {typeof country.jobCount === 'number' && (
                              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-brand-muted">
                                {country.jobCount}
                              </span>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                    <div className="mt-2 border-t border-slate-100 pt-2">
                      <Link
                        href="/countries"
                        onClick={() => setOpenDropdown(null)}
                        className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-bold uppercase tracking-wide text-brand-primary hover:bg-brand-light"
                      >
                        View All Countries
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Categories Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('categories')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'categories'}
                onClick={() => handleDropdownButtonClick('categories')}
                className={navItemClass(pathname.startsWith('/categories'))}
              >
                <Layers className="h-4 w-4 shrink-0" />
                <span>Categories</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openDropdown === 'categories' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openDropdown === 'categories' && (
                <div className="absolute left-0 top-full pt-3 w-64 z-50">
                  <div className="rounded-2xl border border-slate-200/90 bg-white p-2 shadow-2xl">
                    <div className="max-h-72 overflow-y-auto space-y-0.5">
                      {categories.map((cat) => (
                        <Link
                          key={cat._id}
                          href={`/categories/${cat.slug}`}
                          onClick={() => setOpenDropdown(null)}
                          className="flex items-center justify-between rounded-xl px-3 py-2 text-xs sm:text-sm text-brand-text hover:bg-brand-light hover:text-brand-primary transition-colors"
                        >
                          <span className="flex items-center gap-2.5 font-semibold min-w-0">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand-light text-brand-primary">
                              <DynamicIcon name={cat.icon} className="h-3.5 w-3.5" />
                            </span>
                            <span className="truncate">{cat.name}</span>
                          </span>
                          {typeof cat.jobCount === 'number' && (
                            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-brand-muted">
                              {cat.jobCount}
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                    <div className="mt-2 border-t border-slate-100 pt-2">
                      <Link
                        href="/categories"
                        onClick={() => setOpenDropdown(null)}
                        className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-bold uppercase tracking-wide text-brand-primary hover:bg-brand-light"
                      >
                        View All Categories
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link href="/about" className={navItemClass(pathname === '/about')}>
              <Users className="h-4 w-4 shrink-0" />
              <span>About Us</span>
            </Link>

            <Link href="/contact" className={navItemClass(pathname === '/contact')}>
              <Mail className="h-4 w-4 shrink-0" />
              <span>Contact</span>
            </Link>
          </nav>

          {/* Right: Phone + WhatsApp CTA */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <a
              href={`tel:${phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.08] hover:bg-white/15 hover:border-[#38BDF8]/45 pl-1.5 pr-3.5 py-1.5 text-xs xl:text-[13px] font-bold text-white transition-all duration-200 whitespace-nowrap"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#38BDF8]/20 text-[#38BDF8] shrink-0">
                <Phone className="h-3.5 w-3.5" />
              </span>
              <span className="hidden xl:inline">{phone}</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#08A957] to-[#10B981] hover:from-[#07964D] hover:to-[#059669] px-4 py-2 text-xs xl:text-[13px] font-bold text-white shadow-[0_4px_16px_rgba(8,169,87,0.4)] hover:shadow-[0_6px_20px_rgba(8,169,87,0.55)] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>WhatsApp Us</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle Menu"
            className="lg:hidden inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Dropdown Panel */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/15 bg-white -mx-4 sm:-mx-6 lg:-mx-8 px-4 py-4 shadow-2xl space-y-1.5 max-h-[80vh] overflow-y-auto">
            <Link
              href="/"
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold transition-colors ${
                pathname === '/'
                  ? 'bg-brand-primary text-white'
                  : 'text-brand-navy hover:bg-brand-light'
              }`}
            >
              <Home className="h-4 w-4" /> Home
            </Link>
            <Link
              href="/jobs"
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold transition-colors ${
                pathname.startsWith('/jobs')
                  ? 'bg-brand-primary text-white'
                  : 'text-brand-navy hover:bg-brand-light'
              }`}
            >
              <Briefcase className="h-4 w-4" /> Jobs
            </Link>

            {/* Mobile Countries Accordion */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion((prev) => (prev === 'countries' ? null : 'countries'))
                }
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold transition-colors ${
                  pathname.startsWith('/countries')
                    ? 'bg-brand-primary text-white'
                    : 'text-brand-navy hover:bg-brand-light'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Globe2 className="h-4 w-4" /> Countries
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileAccordion === 'countries' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileAccordion === 'countries' && (
                <div className="mt-1 ml-4 pl-3 border-l-2 border-brand-light space-y-1">
                  {countries.slice(0, 8).map((c) => {
                    const flagUrl = getCountryFlagUrl(
                      c.slug,
                      c.name,
                      c.isoCode,
                      c.flagImage
                    );
                    return (
                      <Link
                        key={c._id}
                        href={`/countries/${c.slug}`}
                        className="flex items-center justify-between rounded-lg px-3 py-1.5 text-xs font-semibold text-brand-text hover:bg-brand-light"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span className="flex h-4 w-4 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200">
                            {flagUrl ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={flagUrl}
                                alt={c.name}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <span className="text-[10px]">{c.flag}</span>
                            )}
                          </span>
                          <span className="truncate">{c.name}</span>
                        </span>
                        <span className="text-[11px] text-brand-muted">{c.jobCount ?? 0}</span>
                      </Link>
                    );
                  })}
                  <Link
                    href="/countries"
                    className="block rounded-lg px-3 py-1.5 text-xs font-bold text-brand-primary"
                  >
                    View All Countries →
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Categories Accordion */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion((prev) =>
                    prev === 'categories' ? null : 'categories'
                  )
                }
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold transition-colors ${
                  pathname.startsWith('/categories')
                    ? 'bg-brand-primary text-white'
                    : 'text-brand-navy hover:bg-brand-light'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Layers className="h-4 w-4" /> Categories
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileAccordion === 'categories' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileAccordion === 'categories' && (
                <div className="mt-1 ml-4 pl-3 border-l-2 border-brand-light space-y-1">
                  {categories.slice(0, 8).map((cat) => (
                    <Link
                      key={cat._id}
                      href={`/categories/${cat.slug}`}
                      className="flex items-center justify-between rounded-lg px-3 py-1.5 text-xs font-semibold text-brand-text hover:bg-brand-light"
                    >
                      <span>{cat.name}</span>
                      <span className="text-[11px] text-brand-muted">{cat.jobCount ?? 0}</span>
                    </Link>
                  ))}
                  <Link
                    href="/categories"
                    className="block rounded-lg px-3 py-1.5 text-xs font-bold text-brand-primary"
                  >
                    View All Categories →
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/about"
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold transition-colors ${
                pathname === '/about'
                  ? 'bg-brand-primary text-white'
                  : 'text-brand-navy hover:bg-brand-light'
              }`}
            >
              <Users className="h-4 w-4" /> About Us
            </Link>
            <Link
              href="/contact"
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold transition-colors ${
                pathname === '/contact'
                  ? 'bg-brand-primary text-white'
                  : 'text-brand-navy hover:bg-brand-light'
              }`}
            >
              <Mail className="h-4 w-4" /> Contact
            </Link>

            <div className="pt-3 mt-2 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="flex items-center justify-center gap-2 rounded-xl border border-brand-primary/20 bg-brand-light px-4 py-2.5 text-sm font-bold text-brand-navy"
              >
                <Phone className="h-4 w-4 text-brand-primary" />
                {phone}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-brand-success px-4 py-2.5 text-sm font-bold text-white"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp Us
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
