import type { Metadata } from 'next';
import { Instrument_Serif } from 'next/font/google';
import styles from '@/components/creative-studio/creative-studio.module.css';

/**
 * Route-scoped layout for HOPEPITOME Creative Studio.
 * Renders an opaque, warm editorial canvas above the site-wide background
 * (same isolation approach as /career-services/layout.tsx). The display
 * serif is self-hosted by next/font and exposed only as a CSS variable on
 * this wrapper, so it cannot affect any other page.
 */
const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--cs-font-serif',
});

const title = 'HOPEPITOME Creative Studio | Design, Social Media & Digital Marketing in India and UAE';
const description =
  'Creative design and digital marketing for SMEs, restaurants, cafés, retail, real estate, travel, salons, clinics and education in India and the UAE. Posters, festival creatives, social media management, reels, branding, Meta and Google Ads.';

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'HOPEPITOME Creative Studio',
    'graphic design India',
    'graphic design UAE',
    'social media management Dubai',
    'social media management India',
    'festival creatives',
    'promotional posters',
    'corporate calendar design',
    'reels editing',
    'Meta Ads',
    'Google Ads',
    'branding and identity',
  ],
  openGraph: {
    title: 'HOPEPITOME Creative Studio — Design. Create. Promote. Grow.',
    description:
      'Creative designs and digital marketing solutions that help your business build visibility, connect with customers and grow. Serving India and the UAE.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Hopepitome',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HOPEPITOME Creative Studio',
    description: 'Design. Create. Promote. Grow. Creative design and digital marketing for India and the UAE.',
  },
};

export default function CreativeStudioLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${styles.root} ${serif.variable}`}>{children}</div>;
}
