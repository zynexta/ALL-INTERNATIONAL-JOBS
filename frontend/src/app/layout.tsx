import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import './globals.css';
import { ToastProvider } from '@/components/ui/ToastProvider';
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://allinternationaljobs.com').replace(
  /\/+$/,
  ''
);
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
  title: {
    default: 'All International Jobs | Overseas Job Vacancies',
    template: '%s | All International Jobs',
  },
  description:
    'Explore overseas job vacancies across Gulf countries, Europe and other global destinations. Find international job opportunities and apply directly through WhatsApp.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/images/logo.png', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/images/logo.png',
  },
  openGraph: {
    type: 'website',
    siteName: 'All International Jobs',
    url: '/',
    title: 'All International Jobs | Overseas Job Vacancies',
    description:
      'Explore overseas job vacancies across Gulf countries, Europe and other global destinations. Find international job opportunities and apply directly through WhatsApp.',
    images: [
      {
        url: '/images/hero-workforce.jpg',
        width: 1200,
        height: 630,
        alt: 'All International Jobs — Overseas Job Vacancies',
      },
      {
        url: '/images/logo.png',
        width: 512,
        height: 512,
        alt: 'All International Jobs Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'All International Jobs | Overseas Job Vacancies',
    description:
      'Explore overseas job vacancies across Gulf countries, Europe and other global destinations. Find international job opportunities and apply directly through WhatsApp.',
    images: ['/images/hero-workforce.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="min-h-screen bg-brand-bg text-brand-text antialiased">
        <GoogleAnalytics />
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}

