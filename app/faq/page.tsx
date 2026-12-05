import React from 'react';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { EXTENDED_FAQS } from '@/lib/config/site';
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Frequently Asked Questions',
  description:
    'Answers on Vicky’s Gym fees (₹3,000/month), free trials, ₹49 day passes, ladies comfort, parking, showers, steam rooms, and Dahisar/Malad branch hours.',
  path: '/faq',
});

export default function FaqPage() {
  return (
    <>
      <StructuredData
        data={[
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'FAQ', path: '/faq' },
          ]),
          buildFaqJsonLd(EXTENDED_FAQS),
        ]}
      />
      <section className="bg-[var(--surface-950)] pt-24 pb-4 lg:pt-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
              HELP &amp; POLICIES
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.025em] text-[var(--text-primary)] sm:text-5xl">
              Frequently Asked Questions
            </h1>
            <p className="mt-4 text-base text-[var(--text-secondary)]">
              Everything you need to know before stepping onto the floor for your free trial.
            </p>
          </div>
        </div>
      </section>

      <FaqAccordion
        items={EXTENDED_FAQS}
        eyebrow="ALL QUESTIONS"
        heading="Pricing, trials, timings & facilities"
      />
      <FinalCtaBand />
    </>
  );
}
