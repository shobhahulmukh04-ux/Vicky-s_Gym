import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { AppProviders } from '@/components/providers/AppProviders';
import { PourScrollBar } from '@/components/effects/PourScrollBar';
import { AtelierCursor } from '@/components/effects/AtelierCursor';
import { ArchitecturalFrame } from '@/components/effects/ArchitecturalFrame';
import { SanctuaryCurtain } from '@/components/effects/SanctuaryCurtain';
import { SilkPageTransition } from '@/components/effects/SilkPageTransition';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingActions } from '@/components/layout/FloatingActions';
import { QuickTrialModal } from '@/components/forms/QuickTrialModal';
import { CANONICAL_DOMAIN } from '@/lib/seo';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(CANONICAL_DOMAIN),
  title: {
    default: 'SYRO Innovative Fitness — Malad West (Mindspace) & Kandivali East, Mumbai',
    template: '%s | SYRO Innovative Fitness Mumbai',
  },
  description:
    'Mumbai’s architectural fitness & recovery club at Mindspace Malad West and Thakur Village Kandivali East. Ice plunge, red-light Himalayan salt sauna, indoor running track, dedicated yoga studio, and SYRO Eats nutrition bar.',
  icons: {
    icon: [
      { url: '/icon.png', type: 'image/png', sizes: '192x192' },
      { url: '/images/syro-monogram-2026.jpg', type: 'image/jpeg', sizes: '512x512' },
    ],
    apple: [{ url: '/apple-icon.png', type: 'image/png', sizes: '180x180' }],
    shortcut: ['/icon.png'],
  },
  alternates: {
    canonical: CANONICAL_DOMAIN,
  },
  openGraph: {
    title: 'SYRO Innovative Fitness — Performance, Recovery & Longevity in Mumbai',
    description:
      '4.9★ architectural wellness clubs at Mindspace Malad West & Thakur Village Kandivali East. Next-gen strength, ice plunge, red-light salt sauna, indoor track & SYRO Eats.',
    url: CANONICAL_DOMAIN,
    siteName: 'SYRO Innovative Fitness',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: `${CANONICAL_DOMAIN}/images/syro-hero-club.jpg`,
        width: 1200,
        height: 675,
        alt: 'SYRO Innovative Fitness flagship architectural training floor in Mindspace Malad West',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SYRO Innovative Fitness — Malad West & Kandivali East, Mumbai',
    description:
      'Next-generation strength floor, ice plunge, Himalayan salt red-light sauna, indoor track, yoga sanctuary & SYRO Eats.',
    images: [`${CANONICAL_DOMAIN}/images/syro-hero-club.jpg`],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      data-theme="dark"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning className="min-h-screen flex flex-col">
        <AppProviders>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <SanctuaryCurtain />
          <div aria-hidden="true" className="atelier-film-grain" />
          <ArchitecturalFrame />
          <AtelierCursor />
          <PourScrollBar />
          <Header />
          <main id="main-content" className="flex-1">
            <SilkPageTransition>{children}</SilkPageTransition>
          </main>
          <Footer />
          <FloatingActions />
          <QuickTrialModal />
        </AppProviders>
      </body>
    </html>
  );
}
