import React from 'react';
import { TrainersDirectory } from '@/components/sections/TrainersDirectory';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Certified Trainers & Floor Coaches',
  description:
    'Meet Vicky’s Gym certified floor coaches across Dahisar East and Malad East — specializing in fat loss, strength mechanics, functional turf, and beginner onboarding.',
  path: '/trainers',
});

export default function TrainersPage() {
  return (
    <>
      <StructuredData
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Trainers', path: '/trainers' },
        ])}
      />
      <section className="bg-[var(--surface-950)] pt-24 pb-16 lg:pt-28 lg:pb-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
              COACHES WHO ACTUALLY COACH
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.025em] text-[var(--text-primary)] sm:text-5xl">
              Certified floor trainers across every shift
            </h1>
            <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed">
              General form supervision and beginner onboarding are included with every membership —
              with optional 1-on-1 Personal Training available when you want dedicated programming.
            </p>
          </div>

          <TrainersDirectory />
        </div>
      </section>
      <FinalCtaBand
        headline="Meet our coaches in person during your free trial"
        subhead="Walk in for a 10-minute form check and a custom starter roadmap matched to your schedule."
      />
    </>
  );
}
