import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { PublicShell } from '@/components/layout/PublicShell';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { RecruitmentSafetyNotice } from '@/components/seo/RecruitmentSafetyNotice';
import { CAREER_GUIDES, getGuideBySlug } from '@/data/guides';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://allinternationaljobs.com').replace(
  /\/+$/,
  ''
);

export function generateStaticParams() {
  return CAREER_GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return { title: 'Guide Not Found' };

  return {
    title: guide.seoTitle,
    description: guide.metaDescription,
    alternates: {
      canonical: `/guides/${guide.slug}`,
    },
    openGraph: {
      title: guide.seoTitle,
      description: guide.metaDescription,
      url: `/guides/${guide.slug}`,
      type: 'article',
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    notFound();
  }

  const relatedGuides = CAREER_GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.metaDescription,
    mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}`,
    publisher: {
      '@type': 'Organization',
      name: 'All International Jobs',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/logo.png`,
      },
    },
  };

  return (
    <PublicShell>
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'Career Guides', path: '/guides' },
          { name: guide.title, path: `/guides/${guide.slug}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <section className="bg-brand-navy py-10 text-white">
        <div className="container-page max-w-4xl">
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-200 hover:text-white mb-4"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Career Guides
          </Link>
          <span className="block w-fit rounded-lg bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-100 mb-3">
            {guide.categoryLabel}
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">{guide.title}</h1>
          <p className="mt-3 text-sm sm:text-base text-blue-100 leading-relaxed">
            {guide.summary}
          </p>
        </div>
      </section>

      <article className="container-page max-w-4xl py-10 sm:py-12 space-y-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-card space-y-7">
          {guide.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-xl font-extrabold text-brand-navy">{section.heading}</h2>
              {section.paragraphs.map((p, idx) => (
                <p key={idx} className="text-sm sm:text-base leading-relaxed text-brand-text">
                  {p}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2 pt-1">
                  {section.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base text-brand-text">
                      <CheckCircle2 className="h-5 w-5 text-brand-primary shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {guide.references.length > 0 && (
            <section className="pt-6 border-t border-slate-100">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-brand-navy mb-3">
                Authoritative Official References
              </h3>
              <ul className="space-y-2">
                {guide.references.map((ref) => (
                  <li key={ref.url}>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:underline"
                    >
                      {ref.label}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <RecruitmentSafetyNotice />

        {/* Internal Links to Jobs & Related Guides */}
        <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-card space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold text-brand-navy">Explore Vacancies &amp; More Guides</h2>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/jobs"
                className="rounded-xl bg-brand-primary px-4 py-2 text-xs font-bold text-white hover:bg-brand-navy"
              >
                Browse All Jobs
              </Link>
              <Link
                href="/gulf-jobs"
                className="rounded-xl border border-blue-200 bg-brand-light px-4 py-2 text-xs font-bold text-brand-navy hover:bg-brand-primary hover:text-white transition-colors"
              >
                Gulf Jobs
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 pt-2">
            {relatedGuides.map((rel) => (
              <Link
                key={rel.slug}
                href={`/guides/${rel.slug}`}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 hover:border-brand-primary hover:bg-brand-light/40 transition-colors"
              >
                <p className="text-xs font-extrabold text-brand-navy line-clamp-2">{rel.title}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-brand-primary">
                  Read Guide <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </PublicShell>
  );
}

