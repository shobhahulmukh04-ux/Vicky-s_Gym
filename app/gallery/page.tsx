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
      <section className="bg-[var(--surface-950)] pt-24 pb-8 lg:pt-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
              FLOOR &amp; EQUIPMENT TOUR
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.025em] text-[var(--text-primary)] sm:text-5xl">
              Step inside our Dahisar &amp; Malad training spaces
            </h1>
            <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed">
              Click any photo to open full-screen view with keyboard arrow navigation. Filter by
              strength zone, turf lane, cardio studio, or steam recovery.
            </p>
          </div>

          {/* Consent-First Photography Policy Callout */}
          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-900)] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]"
                aria-hidden="true"
              />
              <div className="text-xs sm:text-sm text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">Member Photo Consent Policy:</strong>{' '}
                Every real member photograph published on Vicky&apos;s Gym digital channels requires
                a signed DPDP-compliant release form. Demo imagery below is staged for client
                preview prior to the on-site branch photo shoot.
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
