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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'ALL INTERNATIONAL JOBS | Overseas Job Vacancies & International Recruitment',
    template: '%s | ALL INTERNATIONAL JOBS',
  },
  description:
    'Explore verified overseas job vacancies across Saudi Arabia, UAE, Qatar, Kuwait, Oman, and Bahrain. Apply easily via WhatsApp.',
  openGraph: {
    type: 'website',
    siteName: 'ALL INTERNATIONAL JOBS',
    title: 'ALL INTERNATIONAL JOBS | Your Gateway to Global Career Opportunities',
    description:
      'Explore the latest overseas job vacancies and take the next step towards your international career.',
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

