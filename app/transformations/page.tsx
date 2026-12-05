import React from 'react';
import Link from 'next/link';
import { TransformationShowcase } from '@/components/sections/TransformationShowcase';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Member Transformations & Stories',
  description:
    'Illustrative member transformation showcase for Vicky’s Gym & Fitness Centre in Dahisar East and Malad East. Real habits, coached lifting, zero crash diets.',
  path: '/transformations',
});

export default function TransformationsPage() {
  return (
    <>
      <StructuredData
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Transformations', path: '/transformations' },
        ])}
      />
      <section className="bg-[var(--surface-950)] pt-24 pb-6 lg:pt-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
              PROGRESS BUILT SAFELY · DEMO SHOWCASE
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.025em] text-[var(--text-primary)] sm:text-5xl">
              Sustainable transformations, not 30-day gimmicks
            </h1>
            <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed">
              Consistent strength training, practical Indian home nutrition, and attentive floor
              coaching deliver lasting results. See our{' '}
              <Link href="/disclaimer" className="text-[var(--accent)] underline underline-offset-2">
                Health &amp; Fitness Disclaimer
              </Link>{' '}
              for full safety guidance.
            </p>
          </div>
        </div>
      </section>

      <TransformationShowcase compact={false} />
      <FinalCtaBand />
    </>
  );
}
