import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import './globals.css';
import { ToastProvider } from '@/components/ui/ToastProvider';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');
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
    default: 'ALL INTERNATIONAL JOBS | Overseas Job Vacancies & International Recruitment',
    template: '%s | ALL INTERNATIONAL JOBS',
  },
  description:
    'Explore verified overseas job vacancies across Saudi Arabia, UAE, Qatar, Kuwait, Oman, and Bahrain. Apply easily via WhatsApp.',
  icons: {
    icon: '/images/logo.png',
    shortcut: '/images/logo.png',
    apple: '/images/logo.png',
  },
  openGraph: {
    type: 'website',
    siteName: 'ALL INTERNATIONAL JOBS',
    title: 'ALL INTERNATIONAL JOBS | Your Gateway to Global Career Opportunities',
    description:
      'Explore the latest overseas job vacancies and take the next step towards your international career.',
    images: [
      {
        url: '/images/hero-workforce.jpg',
        width: 1200,
        height: 630,
        alt: 'ALL INTERNATIONAL JOBS — Global Career Opportunities',
      },
      {
        url: '/images/logo.png',
        width: 512,
        height: 512,
        alt: 'ALL INTERNATIONAL JOBS Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ALL INTERNATIONAL JOBS | Your Gateway to Global Career Opportunities',
    description:
      'Explore verified overseas job vacancies across Saudi Arabia, UAE, Qatar, Kuwait, Oman, and Bahrain. Apply easily via WhatsApp.',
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
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}

