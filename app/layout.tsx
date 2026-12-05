import type { Metadata } from 'next';
import { Barlow_Condensed, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { AppProviders } from '@/components/providers/AppProviders';
import { PourScrollBar } from '@/components/effects/PourScrollBar';
import { SilkPageTransition } from '@/components/effects/SilkPageTransition';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingActions } from '@/components/layout/FloatingActions';
import { QuickTrialModal } from '@/components/forms/QuickTrialModal';
import { CANONICAL_DOMAIN } from '@/lib/seo';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-barlow-condensed',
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
  weight: ['500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(CANONICAL_DOMAIN),
  title: {
    default: "Vicky's Gym & Fitness Centre — Dahisar East & Malad East, Mumbai",
    template: "%s | Vicky's Gym Mumbai",
  },
  description:
    'Multi-location gym in Dahisar East, Dahisar West & Malad East since 2019. Air-conditioned floors, certified trainers, functional turf lane, steam recovery, and plans from ₹3,000/month. Book your free trial today.',
  icons: {
    icon: [
      { url: '/icon.png', type: 'image/png', sizes: '192x192' },
      { url: '/images/brand-logo.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [{ url: '/apple-icon.png', type: 'image/png', sizes: '180x180' }],
    shortcut: ['/icon.png'],
  },
  alternates: {
    canonical: CANONICAL_DOMAIN,
  },
  openGraph: {
    title: "Vicky's Gym & Fitness Centre — Dahisar's Most Trusted Gym",
    description:
      'AC floors, certified trainers, functional turf lane, steam room & honest plans from ₹3,000/month across northern Mumbai.',
    url: CANONICAL_DOMAIN,
    siteName: "Vicky's Gym & Fitness Centre",
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: `${CANONICAL_DOMAIN}/images/hero-gym-floor.jpg`,
        width: 1200,
        height: 675,
        alt: "Vicky's Gym & Fitness Centre main training floor in Dahisar East",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Vicky's Gym & Fitness Centre — Dahisar's Most Trusted Gym",
    description:
      'AC floors, certified trainers, functional turf lane, steam recovery & plans from ₹3,000/month. Book your free trial today.',
    images: [`${CANONICAL_DOMAIN}/images/hero-gym-floor.jpg`],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      data-theme="dark"
      className={`${barlowCondensed.variable} ${jakarta.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning className="min-h-screen flex flex-col">
        <AppProviders>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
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
