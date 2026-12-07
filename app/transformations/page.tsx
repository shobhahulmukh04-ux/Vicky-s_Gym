import React from 'react';
import Link from 'next/link';
import { TransformationShowcase } from '@/components/sections/TransformationShowcase';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Member Journeys & Longevity Results',
  description:
    'Illustrative member progression showcase for SYRO Innovative Fitness in Mindspace (Malad West) and Thakur Village (Kandivali East). Structured strength, contrast recovery & macro dining.',
  path: '/transformations',
});

export default function TransformationsPage() {
  return (
    <>
      <StructuredData
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Member Journeys', path: '/transformations' },
        ])}
      />
      <section className="bg-[var(--surface-950)] pt-28 pb-6 lg:pt-32">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
              MEASURED LONGEVITY · ILLUSTRATIVE DOSSIER
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl leading-[1.02]">
              Sustainable recomposition, never{' '}
              <em className="italic font-normal text-[var(--accent)]">short-term</em> gimmicks.
            </h1>
            <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed">
              Structured biomechanical lifting, indoor track conditioning, contrast recovery, and
              SYRO Eats macro precision build lasting physique and healthspan gains. Review our{' '}
              <Link href="/disclaimer" className="text-[var(--accent)] underline underline-offset-2">
                Health &amp; Fitness Disclaimer
              </Link>{' '}
              for full medical clearance guidance.
            </p>
          </div>
        </div>
      </section>

      <TransformationShowcase compact={false} />
      <FinalCtaBand />
    </>
  );
}
