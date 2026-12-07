import React from 'react';
import { FileDown, ShieldCheck } from 'lucide-react';
import { GalleryFilterGrid } from '@/components/sections/GalleryFilterGrid';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Sanctuary & Equipment Lookbook',
  description:
    'Explore SYRO Innovative Fitness architectural floors, imported strength iron, elevated indoor running track, ice plunge & red-light Himalayan salt sauna, and SYRO Eats lounge.',
  path: '/gallery',
});

export default function GalleryPage() {
  return (
    <>
      <StructuredData
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery' },
        ])}
      />
      <section className="bg-[var(--surface-950)] pt-28 pb-10 lg:pt-32">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
              Architectural Sanctuary Lookbook
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[0.98] tracking-[-0.015em] text-[var(--text-primary)] sm:text-6xl">
              Step inside our Mindspace &amp; Thakur Village{' '}
              <em className="italic font-normal text-[var(--accent)]">sanctuaries</em>.
            </h1>
            <p className="mt-4 max-w-2xl text-base text-[var(--text-secondary)] leading-relaxed">
              Select any plate to inspect full-screen with keyboard arrow navigation. Filter by
              strength floor, indoor track, contrast recovery suite, or SYRO Eats nutrition lounge.
            </p>
          </div>

          {/* Consent-First Photography Policy Callout */}
          <div className="mt-8 flex flex-col gap-4 border border-white/12 bg-[#111114] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]"
                aria-hidden="true"
              />
              <div className="text-xs sm:text-sm text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">Member Privacy &amp; Consent Policy:</strong>{' '}
                Every member photograph published on SYRO Innovative Fitness channels requires a
                signed DPDP-compliant release form. We uphold strict privacy across all floors and
                recovery suites.
              </div>
            </div>
            <a
              href="/forms/photo-consent-template.pdf"
              download
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 border border-[var(--accent)] px-4 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-fg)] transition-colors whitespace-nowrap"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>Photo Consent Form (PDF)</span>
            </a>
          </div>
        </div>
      </section>

      <GalleryFilterGrid />

      <FinalCtaBand
        headline="Photography tells half the story — experience the sanctuary in person"
        subhead="Reserve a private club tour at Mindspace (Malad West) or Thakur Village (Kandivali East)."
      />
    </>
  );
}
