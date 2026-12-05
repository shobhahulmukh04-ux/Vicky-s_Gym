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
      <section className="bg-[#0B0B0A] pt-28 pb-12 lg:pt-32 lg:pb-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[var(--accent)]">Help &amp; Policies</p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.015em] text-[var(--text-primary)] sm:text-6xl">
              Frequently asked questions.
            </h1>
            <p className="mt-4 max-w-2xl text-base text-[var(--text-secondary)]">
              Everything you need to know before stepping onto the floor for your free trial.
            </p>
          </div>
        </div>
      </section>

      <FaqAccordion
        items={EXTENDED_FAQS}
        eyebrow="01. All Questions"
        heading="Pricing, trials, timings & facilities."
      />
      <FinalCtaBand />
    </>
  );
}
