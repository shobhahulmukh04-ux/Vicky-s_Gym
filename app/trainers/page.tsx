import React from 'react';
import { TrainersDirectory } from '@/components/sections/TrainersDirectory';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Performance Coaches & Longevity Specialists',
  description:
    'Meet the certified biomechanics, strength, indoor track, yoga, and contrast recovery coaches at SYRO Innovative Fitness across Mindspace (Malad West) and Thakur Village (Kandivali East).',
  path: '/trainers',
});

export default function TrainersPage() {
  return (
    <>
      <StructuredData
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Coaches', path: '/trainers' },
        ])}
      />
      <section className="bg-[var(--surface-950)] pt-28 pb-16 lg:pt-32 lg:pb-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
              PERFORMANCE FACULTY · BIOMECHANICS &amp; RECOVERY
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl leading-[1.02]">
              Certified coaches across every{' '}
              <em className="italic font-normal text-[var(--accent)]">discipline</em>.
            </h1>
            <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed">
              Day-1 movement screening and floor supervision are included with every membership —
              with bespoke 1-on-1 strength, track conditioning, and recovery programming available on
              request.
            </p>
          </div>

          <TrainersDirectory />
        </div>
      </section>
      <FinalCtaBand
        headline="Meet our coaching faculty during your private club tour"
        subhead="Walk in for a 15-minute movement briefing and a custom training & recovery roadmap."
      />
    </>
  );
}
