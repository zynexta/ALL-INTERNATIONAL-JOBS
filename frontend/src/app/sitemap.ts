import type { MetadataRoute } from 'next';
import { serverFetch } from '@/lib/api';
import { Category, Country, Job } from '@/types';

export const dynamic = 'force-dynamic';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://allinternationaljobs.com').replace(
  /\/+$/,
  ''
);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: 'daily', priority: 1.0 },
    { url: `${SITE_URL}/jobs`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/countries`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/categories`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/about`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/contact`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/privacy-policy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/terms`, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const [jobs, countries, categories] = await Promise.all([
    serverFetch<Job[]>('/jobs?limit=500', { revalidate: 60 }),
    serverFetch<Country[]>('/countries', { revalidate: 60 }),
    serverFetch<Category[]>('/categories', { revalidate: 60 }),
  ]);

  const jobRoutes: MetadataRoute.Sitemap = (jobs || []).map((job) => ({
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
