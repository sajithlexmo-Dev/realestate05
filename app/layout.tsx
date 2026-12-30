import type { Metadata } from 'next';
import { Outfit, Plus_Jakarta_Sans } from 'next/font/google';
import PageTransition from '@/components/PageTransition';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Realar Living Solutions — Luxury Architectural Real Estate',
  description:
    'Luxury architectural real estate showcase, modern residences, curated amenities, property advisory team, and editorial insights.',
  openGraph: {
    title: 'Realar Living Solutions — Luxury Architectural Real Estate',
    description:
      'Luxury architectural real estate showcase, modern residences, curated amenities, property advisory team, and editorial insights.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Realar Living Solutions — Luxury Architectural Real Estate',
    description:
      'Luxury architectural real estate showcase, modern residences, curated amenities, property advisory team, and editorial insights.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${plusJakartaSans.variable}`}>
      <body
        className="bg-[#1A252E] text-[#F1F5F9] antialiased selection:bg-[#EED37E] selection:text-[#162028]"
        suppressHydrationWarning
      >
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
