import axios from 'axios';

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach stored token if present in browser (complementing HttpOnly cookie)
apiClient.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('aij_admin_token');
    if (token && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

/**
 * Server-side fetch helper for Next.js Server Components & Metadata generation.
 */
export async function serverFetch<T>(
  endpoint: string,
  options?: { revalidate?: number }
): Promise<T | null> {
  try {
    const url = `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
    const res = await fetch(url, {
      next: { revalidate: options?.revalidate ?? 60 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data as T;
  } catch {
    return null;
  }
}

export async function serverFetchWithMeta<T>(
  endpoint: string,
  options?: { revalidate?: number }
): Promise<{ data: T; meta?: { page: number; limit: number; total: number; totalPages: number } } | null> {
  try {
    const url = `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
    const res = await fetch(url, {
      next: { revalidate: options?.revalidate ?? 30 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return { data: json.data as T, meta: json.meta };
  } catch {
    return null;
  }
}

