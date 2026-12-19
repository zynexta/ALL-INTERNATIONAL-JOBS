import type { MetadataRoute } from 'next';
import { serverFetch, serverFetchWithMeta } from '@/lib/api';
import { Category, Country, Job } from '@/types';
import { CAREER_GUIDES } from '@/data/guides';

export const dynamic = 'force-dynamic';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://allinternationaljobs.com').replace(
  /\/+$/,
  ''
);

async function fetchAllActiveJobs(): Promise<Job[]> {
  const firstPage = await serverFetchWithMeta<Job[]>('/jobs?limit=50&page=1', {
    revalidate: 60,
  });
  if (!firstPage?.data) return [];

  const allJobs = [...firstPage.data];
  const totalPages = firstPage.meta?.totalPages ?? 1;

  if (totalPages > 1) {
    const pagePromises = Array.from({ length: totalPages - 1 }, (_, i) =>
      serverFetchWithMeta<Job[]>(`/jobs?limit=50&page=${i + 2}`, { revalidate: 60 })
    );
    const results = await Promise.all(pagePromises);
    results.forEach((res) => {
      if (res?.data) {
        allJobs.push(...res.data);
      }
    });
  }

  return allJobs;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: 'daily', priority: 1.0 },
    { url: `${SITE_URL}/jobs`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/gulf-jobs`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/countries`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/categories`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/guides`, changeFrequency: 'weekly', priority: 0.75 },
    { url: `${SITE_URL}/about`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/contact`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/privacy-policy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/terms`, changeFrequency: 'yearly', priority: 0.3 },
    ...CAREER_GUIDES.map((g) => ({
      url: `${SITE_URL}/guides/${g.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];

  const [jobs, countries, categories] = await Promise.all([
    fetchAllActiveJobs(),
    serverFetch<Country[]>('/countries', { revalidate: 60 }),
    serverFetch<Category[]>('/categories', { revalidate: 60 }),
  ]);

  const jobRoutes: MetadataRoute.Sitemap = jobs.map((job) => ({
    url: `${SITE_URL}/jobs/${job.slug}`,
    lastModified: job.updatedAt ? new Date(job.updatedAt) : new Date(),
    changeFrequency: 'daily',
    priority: 0.85,
  }));

  const countryRoutes: MetadataRoute.Sitemap = (countries || []).map((c) => ({
    url: `${SITE_URL}/countries/${c.slug}`,
    changeFrequency: 'weekly',
    priority: 0.75,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = (categories || []).map((cat) => ({
    url: `${SITE_URL}/categories/${cat.slug}`,
    changeFrequency: 'weekly',
    priority: 0.75,
  }));

  return [...staticRoutes, ...jobRoutes, ...countryRoutes, ...categoryRoutes];
}
