import React from 'react';
import { FileDown, ShieldCheck } from 'lucide-react';
import { GalleryFilterGrid } from '@/components/sections/GalleryFilterGrid';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Floor & Equipment Gallery',
  description:
    'Tour Vicky’s Gym air-conditioned floors, dual cable crossovers, heavy dumbbells, outdoor synthetic turf lane, cardio studio, and steam recovery rooms.',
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
      <section className="bg-[#0B0B0A] pt-28 pb-10 lg:pt-32">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[var(--accent)]">Floor &amp; Equipment Tour</p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.015em] text-[var(--text-primary)] sm:text-6xl">
              Step inside our Dahisar &amp; Malad training spaces.
            </h1>
            <p className="mt-4 max-w-2xl text-base text-[var(--text-secondary)] leading-relaxed">
              Click any photo to open full-screen view with keyboard arrow navigation. Filter by
              strength zone, turf lane, cardio studio, or steam recovery.
            </p>
          </div>

          {/* Consent-First Photography Policy Callout */}
          <div className="mt-8 flex flex-col gap-4 border border-white/12 bg-[#131311] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]"
                aria-hidden="true"
              />
              <div className="text-xs sm:text-sm text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">Member Photo Consent Policy:</strong>{' '}
                Every member photograph published on Vicky&apos;s Gym channels requires a signed
                DPDP-compliant release form. We never publish candid floor photos without explicit
                permission.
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
        headline="Photos only tell half the story — feel the floor yourself"
        subhead="Book a free trial tour at Kokanipada, C.S. Road, Dahisar West, or Malad East."
      />
    </>
  );
}
