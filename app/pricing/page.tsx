import React from 'react';
import { Check, Minus } from 'lucide-react';
import { PricingPreview } from '@/components/sections/PricingPreview';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { EXTENDED_FAQS } from '@/lib/config/site';
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Membership Pricing & Plans',
  description:
    'Transparent Vicky’s Gym fees in Dahisar East & Malad East: Monthly ₹3,000, Quarterly ₹5,500, Half-Yearly ₹8,000, Annual ₹11,000, plus ₹49 FlexIndia Day Pass.',
  path: '/pricing',
});

const COMPARISON_ROWS = [
  { feature: 'Air-Conditioned Strength & Free-Weight Floor', m: true, q: true, h: true, a: true },
  { feature: 'Cardio Studio & Outdoor Functional Turf Lane', m: true, q: true, h: true, a: true },
  { feature: 'Day-1 Orientation & Floor Coach Guidance', m: true, q: true, h: true, a: true },
  { feature: 'Clean Lockers, Hot/Cold Showers & Hydration', m: true, q: true, h: true, a: true },
  { feature: 'Detox Steam Room Recovery Access', m: false, q: true, h: true, a: true },
  { feature: 'Monthly Trainer Progress & Form Review', m: false, q: true, h: true, a: true },
  { feature: 'Starter Diet & Nutrition Consultation', m: false, q: false, h: true, a: true },
  { feature: 'Quarterly Body-Composition Check-Ins', m: false, q: false, h: false, a: true },
];

export default function PricingPage() {
  const pricingFaqs = EXTENDED_FAQS.filter((f) => f.category === 'Pricing' || f.category === 'Trial');

  return (
    <>
      <StructuredData
        data={[
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Pricing', path: '/pricing' },
          ]),
          buildFaqJsonLd(pricingFaqs),
        ]}
      />

      <section className="bg-[var(--surface-950)] pt-24 pb-6 lg:pt-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
              MEMBERSHIP PLANS · ZERO HIDDEN FEES
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.025em] text-[var(--text-primary)] sm:text-5xl">
              Clear pricing from ₹917/month
            </h1>
            <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed">
              Every tier gives you full access to our AC floors, heavy weights, cardio studio, and
              certified floor coaches. Start with a free trial first — pay only when you love the
              vibe.
            </p>
          </div>
        </div>
      </section>

      <PricingPreview showAllPlans />

      {/* Full Inclusions Matrix */}
      <section
        aria-labelledby="compare-heading"
        className="bg-[var(--surface-900)] py-16 lg:py-24 border-t border-[var(--surface-700)]"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <h2
            id="compare-heading"
            className="font-display text-2xl font-extrabold text-[var(--text-primary)] sm:text-3xl mb-8"
          >
            What&apos;s included in each membership tier
          </h2>

          <div className="overflow-x-auto rounded-2xl border border-[var(--surface-700)] bg-[var(--surface-950)]">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--surface-700)] text-xs uppercase tracking-[0.06em] text-[var(--text-secondary)]">
                  <th className="py-4 px-5 font-semibold">Facility / Benefit</th>
                  <th className="py-4 px-4 font-mono text-center">Monthly (₹3,000)</th>
                  <th className="py-4 px-4 font-mono text-center text-[var(--accent)]">
                    Quarterly (₹5,500)
                  </th>
                  <th className="py-4 px-4 font-mono text-center">Half-Yearly (₹8,000)</th>
                  <th className="py-4 px-4 font-mono text-center">Annual (₹11,000)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--surface-700)]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-[var(--surface-900)]/60">
                    <td className="py-4 px-5 font-medium text-[var(--text-primary)]">
                      {row.feature}
                    </td>
                    {[row.m, row.q, row.h, row.a].map((included, idx) => (
                      <td key={idx} className="py-4 px-4 text-center">
                        {included ? (
                          <Check
                            className="mx-auto h-4 w-4 text-[var(--accent)]"
                            aria-label="Included"
                          />
                        ) : (
                          <Minus
                            className="mx-auto h-4 w-4 text-[var(--text-secondary)]/40"
                            aria-label="Not included"
                          />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--text-secondary)]">
            Accepted payment methods: UPI (GPay, PhonePe, Paytm), debit/credit cards, and cash at
            branch reception. Optional 1-on-1 Personal Training packages available on request.
          </p>
        </div>
      </section>

      <FaqAccordion
        items={pricingFaqs}
        eyebrow="PRICING & TRIAL FAQS"
        heading="Questions about memberships and payments"
      />
      <FinalCtaBand />
    </>
  );
}
